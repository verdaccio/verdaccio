import nock from 'nock';
import { createHash, createPublicKey, createVerify } from 'node:crypto';
import { rm } from 'node:fs/promises';
import path from 'node:path';
import supertest from 'supertest';
import { afterEach, describe, expect, test } from 'vitest';

import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { Dist } from '@verdaccio/types';

import { getNewToken, initializeServerWithContext } from '../../integration/_helper';

const key = path.resolve(
  import.meta.dirname,
  '../../../../store/test/fixtures/signing/private.pem'
);
const directories: string[] = [];

afterEach(async () => {
  nock.cleanAll();
  await Promise.all(
    directories.splice(0).map((directory) => rm(directory, { recursive: true, force: true }))
  );
});

function manifest(name: string, version = '1.0.0') {
  const data = generatePackageMetadata(name, version);
  const bytes = Buffer.from(Object.values(data._attachments)[0].data!, 'base64');
  Object.assign(data.versions[version].dist, {
    integrity: `sha512-${createHash('sha512').update(bytes).digest('base64')}`,
    shasum: createHash('sha1').update(bytes).digest('hex'),
  });
  return data;
}

async function server() {
  const context = await initializeServerWithContext('stage.yaml', {
    flags: { stage: true, signatures: true },
    security: { signing: { key } } as any,
  });
  directories.push(context.config.storage!);
  const token = await getNewToken(context.app, { name: 'owner', password: 'secretPass' });
  return { ...context, authorization: `Bearer ${token}` };
}

// signatures.yaml proxies npmjs and a mirror, whose keys are mocked per test
async function serverWithUplinks() {
  const context = await initializeServerWithContext('signatures.yaml', {
    security: { signing: { key } } as any,
  });
  directories.push(context.config.storage!);
  return context;
}

const uplinkKey = (keyid: string) => ({
  expires: null,
  keyid,
  keytype: 'ecdsa-sha2-nistp256',
  scheme: 'ecdsa-sha2-nistp256',
  key: `key-${keyid}`,
});

async function verify(app: any, name: string, dist: Dist) {
  const response = await supertest(app).get('/-/npm/v1/keys').expect(200);
  expect(response.body.keys).toHaveLength(1);
  const publishedKey = response.body.keys[0];
  expect(dist.signatures).toHaveLength(1);
  expect(dist.signatures![0].keyid).toBe(publishedKey.keyid);
  const publicKey = createPublicKey({
    key: Buffer.from(publishedKey.key, 'base64'),
    format: 'der',
    type: 'spki',
  });
  expect(
    createVerify('SHA256')
      .update(`${name}@1.0.0:${dist.integrity}`)
      .verify(publicKey, dist.signatures![0].sig, 'base64')
  ).toBe(true);
}

describe('registry signing over HTTP', () => {
  test('serves the registry key ahead of the uplink keys and never an uplink key under its id', async () => {
    const { app, storage } = await serverWithUplinks();
    const own = storage.signingKeyId;
    nock('https://registry.npmjs.org')
      .get('/-/npm/v1/keys')
      .reply(200, { keys: [uplinkKey('SHA256:npmjs'), uplinkKey(own!)] });
    nock('https://mirror.example.test').get('/-/npm/v1/keys').reply(404);

    const response = await supertest(app).get('/-/npm/v1/keys').expect(200);
    expect(response.body.keys.map((item: any) => item.keyid)).toEqual([own, 'SHA256:npmjs']);
    expect(response.body.keys[0].key).not.toBe(`key-${own}`);
  });

  test('serves the registry key when no uplink publishes keys', async () => {
    const { app, storage } = await serverWithUplinks();
    nock('https://registry.npmjs.org').get('/-/npm/v1/keys').reply(404);
    nock('https://mirror.example.test').get('/-/npm/v1/keys').reply(404);

    const response = await supertest(app).get('/-/npm/v1/keys').expect(200);
    expect(response.body.keys.map((item: any) => item.keyid)).toEqual([storage.signingKeyId]);
  });

  test.each(['local-signed', '@scope/local-signed'])(
    'serves verifiable full and abbreviated metadata for %s and preserves it on deprecation',
    async (name) => {
      const { app, authorization } = await server();
      const data = manifest(name);
      delete data.versions['1.0.0'].dist.integrity;
      data.versions['1.0.0'].dist.signatures = [{ keyid: 'client', sig: 'untrusted' }];
      const url = `/${encodeURIComponent(name)}`;
      await supertest(app).put(url).set('authorization', authorization).send(data).expect(201);
      const full = await supertest(app).get(url).set('host', 'registry.test').expect(200);
      const dist = structuredClone(full.body.versions['1.0.0'].dist);
      await verify(app, name, dist);
      const abbreviated = await supertest(app)
        .get(url)
        .set('host', 'registry.test')
        .set('accept', 'application/vnd.npm.install-v1+json')
        .expect(200);
      expect(abbreviated.body.versions['1.0.0'].dist).toEqual(dist);
      full.body.versions['1.0.0'].deprecated = 'use the next version';
      full.body.versions['1.0.0'].dist.integrity = 'client-mutation';
      full.body.versions['1.0.0'].dist.signatures = [];
      await supertest(app).put(url).set('authorization', authorization).send(full.body).expect(201);
      const deprecated = await supertest(app).get(url).set('host', 'registry.test').expect(200);
      expect(deprecated.body.versions['1.0.0'].deprecated).toBe('use the next version');
      expect(deprecated.body.versions['1.0.0'].dist).toEqual(dist);
    }
  );

  test('rejects mismatched integrity and leaves no published version', async () => {
    const { app, authorization, storage } = await server();
    const data = manifest('local-invalid');
    data.versions['1.0.0'].dist.integrity = 'sha512-wrong';
    const response = await supertest(app)
      .put('/local-invalid')
      .set('authorization', authorization)
      .send(data)
      .expect(400);
    expect(response.body.error).toContain('dist.integrity');
    await expect(storage.getPackageLocalMetadata('local-invalid')).rejects.toMatchObject({
      statusCode: 404,
    });
  });

  test.each([false, true])(
    'uses the same validation and signer when approving a staged package (invalid %s)',
    async (invalid) => {
      const { app, authorization } = await server();
      const name = 'local-staged';
      const data = manifest(name);
      if (invalid) data.versions['1.0.0'].dist.integrity = 'sha512-wrong';
      const staged = await supertest(app)
        .post(`/-/stage/package/${name}`)
        .set('authorization', authorization)
        .send(data)
        .expect(201);
      const id = staged.body.stageId;
      await supertest(app)
        .post(`/-/stage/${id}/approve`)
        .set('authorization', authorization)
        .send({})
        .expect(invalid ? 400 : 201);
      if (invalid) {
        await supertest(app).get(`/${name}`).expect(404);
        await supertest(app).get(`/-/stage/${id}`).set('authorization', authorization).expect(200);
      } else {
        const published = await supertest(app).get(`/${name}`).expect(200);
        await verify(app, name, published.body.versions['1.0.0'].dist);
      }
    }
  );
});
