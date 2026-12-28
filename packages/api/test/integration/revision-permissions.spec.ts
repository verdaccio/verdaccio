import type { Application } from 'express';
import supertest from 'supertest';
import { beforeEach, describe, expect, test } from 'vitest';

import { HEADERS, HTTP_STATUS, TOKEN_BEARER } from '@verdaccio/core';
import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { Manifest } from '@verdaccio/types';

import {
  buildToken,
  getNewToken,
  getPackage,
  initializeServer,
  publishVersionWithToken,
} from './_helper';

const pkgName = 'revision-permissions';
const newOwners = [{ name: 'remover', email: '' }];

const updates: [string, (manifest: Manifest) => unknown][] = [
  ['version', () => generatePackageMetadata(pkgName, '2.0.0')],
  ['owners', ({ _id, _rev }) => ({ _id, _rev, maintainers: newOwners })],
  [
    'deprecation',
    (manifest) => {
      manifest.versions['1.0.0'].deprecated = 'use 1.0.1';
      return manifest;
    },
  ],
  [
    'removed deprecation',
    (manifest) => {
      manifest.versions['1.0.1'].deprecated = '';
      return manifest;
    },
  ],
  [
    'dist-tag',
    (manifest) => ({ ...manifest, 'dist-tags': { ...manifest['dist-tags'], beta: '1.0.0' } }),
  ],
  [
    'version removal with new owners',
    (manifest) => {
      delete manifest.versions['1.0.2'];
      return { ...manifest, 'dist-tags': { latest: '1.0.1' }, maintainers: newOwners };
    },
  ],
];

describe('permissions on the revision route', () => {
  let app: Application;
  let publisher: string;
  let remover: string;
  let maintainer: string;

  const put = (path: string, token: string, body: unknown) =>
    supertest(app)
      .put(path)
      .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
      .set(HEADERS.CONTENT_TYPE, HEADERS.JSON)
      .send(body as object);
  const read = async (): Promise<Manifest> =>
    (await getPackage(app, publisher, pkgName).set('host', 'localhost')).body;
  const revisionOf = (manifest: Manifest) => `/${pkgName}/-rev/${manifest._rev}`;

  beforeEach(async () => {
    app = await initializeServer('revision-permissions.yaml');
    publisher = await getNewToken(app, { name: 'publisher', password: 'publisher-password' });
    remover = await getNewToken(app, { name: 'remover', password: 'remover-password' });
    maintainer = await getNewToken(app, { name: 'maintainer', password: 'maintainer-password' });
    for (const version of ['1.0.0', '1.0.1', '1.0.2']) {
      await publishVersionWithToken(app, pkgName, version, publisher).expect(HTTP_STATUS.CREATED);
    }
    const manifest = await read();
    manifest.versions['1.0.1'].deprecated = 'use 1.0.2';
    await put(`/${pkgName}`, publisher, manifest).expect(HTTP_STATUS.CREATED);
  });

  test('removes a version with unpublish access only', async () => {
    const manifest = await read();
    delete manifest.versions['1.0.2'];
    manifest['dist-tags'].latest = '1.0.1';
    await put(revisionOf(manifest), remover, manifest).expect(HTTP_STATUS.CREATED);

    const updated = await read();
    expect(Object.keys(updated.versions)).toEqual(['1.0.0', '1.0.1']);
    expect(updated.versions['1.0.1'].deprecated).toEqual('use 1.0.2');
    expect(updated['dist-tags'].latest).toEqual('1.0.1');
  });

  test.each(updates)('needs publish access to update: %s', async (_name, update) => {
    const manifest = await read();
    const body = update(structuredClone(manifest));
    await put(revisionOf(manifest), remover, body).expect(HTTP_STATUS.FORBIDDEN);
    expect(await read()).toEqual(manifest);

    await put(revisionOf(manifest), maintainer, body).expect(HTTP_STATUS.CREATED);
    expect(await read()).not.toEqual(manifest);
  });

  test('needs publish access to create a package', async () => {
    const body = generatePackageMetadata('revision-permissions-new', '1.0.0');
    await put('/revision-permissions-new/-rev/1', remover, body).expect(HTTP_STATUS.FORBIDDEN);
    await getPackage(app, publisher, 'revision-permissions-new', HTTP_STATUS.NOT_FOUND);
  });
});
