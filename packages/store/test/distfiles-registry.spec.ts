import { pseudoRandomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import nock from 'nock';
import { afterEach, beforeAll, describe, expect, test } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import { setup } from '@verdaccio/logger';
import { generateRemotePackageMetadata } from '@verdaccio/test-helper';
import type { Logger, Manifest } from '@verdaccio/types';

import { Storage } from '../src';
import { configExample } from './helpers';

const UPLINK = 'https://fake.verdaccio.org';

let logger: Logger;
beforeAll(async () => {
  logger = await setup({ type: 'stdout', format: 'pretty', level: 'warn' });
});

describe('_distfiles bookkeeping', () => {
  test('records the uplink a version was merged from', async () => {
    const storagePath = path.join(
      fs.mkdtempSync(path.join(os.tmpdir(), '/verdaccio-storage-')),
      pseudoRandomBytes(5).toString('hex')
    );
    const config = new Config(
      configExample(
        { ...getDefaultConfig(), storage: storagePath },
        './fixtures/config/syncSingleUplinksMetadata.yaml',
        import.meta.dirname
      )
    );
    const storage = new Storage(config, logger);
    await storage.init(config);

    const remote = generateRemotePackageMetadata('foo', '1.0.0', UPLINK) as Manifest;
    await storage.updateVersionsNext('foo', remote, 'ver');

    const cached = JSON.parse(
      fs.readFileSync(path.join(storagePath, 'foo', 'package.json'), 'utf8')
    );
    expect(cached._distfiles['foo-1.0.0.tgz']).toMatchObject({
      url: `${UPLINK}/foo/-/foo-1.0.0.tgz`,
      registry: 'ver',
    });
  });
});

describe('missing _distfiles record', () => {
  const ONE = 'http://uplink-one.test';
  const TWO = 'http://uplink-two.test';
  const tarball = path.join(import.meta.dirname, 'fixtures/tarball.tgz');

  afterEach(() => {
    nock.cleanAll();
  });

  /** A storage with a cached package whose distfile records are lost. */
  const createStorage = async (name: string, url: string): Promise<Storage> => {
    const storagePath = fs.mkdtempSync(path.join(os.tmpdir(), '/verdaccio-storage-'));
    const config = new Config({
      ...getDefaultConfig(),
      storage: storagePath,
      uplinks: {
        one: { url: ONE, headers: { authorization: 'Bearer one' } },
        two: { url: TWO, headers: { authorization: 'Bearer two' } },
      },
      packages: { '**': { access: '$all', publish: '$all', proxy: ['one', 'two'] } },
    } as any);
    const storage = new Storage(config, logger);
    await storage.init(config);
    await storage.updateVersionsNext(name, manifestOf(name, url), 'one');

    const manifestPath = path.join(storagePath, name, 'package.json');
    const cached = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    fs.writeFileSync(manifestPath, JSON.stringify({ ...cached, _distfiles: {} }));
    return storage;
  };

  const manifestOf = (name: string, url: string): Manifest => {
    const manifest = generateRemotePackageMetadata(name, '1.0.0', ONE) as Manifest;
    manifest.versions['1.0.0'].dist.tarball = url;
    return manifest;
  };

  const download = async (storage: Storage, name: string): Promise<Buffer> => {
    const stream = await storage.getTarball(name, `${name}-1.0.0.tgz`, {
      signal: new AbortController().signal,
    });
    return new Promise((resolve, reject) => {
      const chunks: Buffer[] = [];
      stream.on('data', (chunk) => chunks.push(chunk));
      stream.on('end', () => resolve(Buffer.concat(chunks)));
      stream.on('error', reject);
    });
  };

  test('recovers the location from the uplink that knows the package', async () => {
    const storage = await createStorage(
      'recover-location',
      `${ONE}/old/recover-location-1.0.0.tgz`
    );
    const url = `${TWO}/new/recover-location-1.0.0.tgz`;
    nock(ONE).get('/recover-location').reply(404, {});
    nock(TWO, { reqheaders: { authorization: 'Bearer two' } })
      .get('/recover-location')
      .reply(200, manifestOf('recover-location', url) as any)
      .get('/new/recover-location-1.0.0.tgz')
      .replyWithFile(200, tarball);

    expect(await download(storage, 'recover-location')).toEqual(fs.readFileSync(tarball));
  });

  test('recovers a tarball hosted on a CDN', async () => {
    const url = 'http://cdn.test/recover-cdn-1.0.0.tgz';
    const storage = await createStorage('recover-cdn', url);
    nock(ONE)
      .get('/recover-cdn')
      .reply(200, manifestOf('recover-cdn', url) as any);
    nock('http://cdn.test', { badheaders: ['authorization'] })
      .get('/recover-cdn-1.0.0.tgz')
      .replyWithFile(200, tarball);

    expect(await download(storage, 'recover-cdn')).toEqual(fs.readFileSync(tarball));
  });

  test('returns 404 when no uplink knows the tarball', async () => {
    const storage = await createStorage('recover-unknown', `${ONE}/recover-unknown-1.0.0.tgz`);
    nock(ONE)
      .get('/recover-unknown')
      .reply(404, {})
      .get('/recover-unknown-1.0.0.tgz')
      .replyWithFile(200, tarball);
    nock(TWO).get('/recover-unknown').reply(404, {});

    await expect(download(storage, 'recover-unknown')).rejects.toMatchObject({ statusCode: 404 });
  });

  test('returns 503 when an uplink cannot answer', async () => {
    const storage = await createStorage('recover-offline', `${ONE}/recover-offline-1.0.0.tgz`);
    nock(ONE).get('/recover-offline').reply(403, {});
    nock(TWO).get('/recover-offline').reply(404, {});

    await expect(download(storage, 'recover-offline')).rejects.toMatchObject({ statusCode: 503 });
  });
});
