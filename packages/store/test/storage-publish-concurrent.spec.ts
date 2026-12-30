import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buffer } from 'node:stream/consumers';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import { HTTP_STATUS } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';
import { generatePackageMetadataWithTarball, generateTarball } from '@verdaccio/test-helper';

import { Storage } from '../src';

const pkgName = 'foo';
let root: string;

afterEach(async () => {
  await fs.rm(root, { recursive: true, force: true });
});

async function createStorage(): Promise<Storage> {
  await setup({ type: 'stdout', format: 'pretty', level: 'fatal' });
  root = await fs.mkdtemp(path.join(os.tmpdir(), 'verdaccio-publish-concurrent-'));
  const config = new Config({
    ...getDefaultConfig(),
    storage: root,
    uplinks: {},
    packages: { '**': { access: '$all', publish: '$all' } },
  });
  const storage = new Storage(config, logger);
  await storage.init(config);
  return storage;
}

async function publish(storage: Storage, content: string) {
  const tarball = await generateTarball({ 'package/package.json': '{}', 'package/data': content });
  return storage.updateManifest(generatePackageMetadataWithTarball(pkgName, '1.0.0', tarball), {
    signal: new AbortController().signal,
    name: pkgName,
    uplinksLook: false,
    revision: '1',
    requestOptions: { host: 'localhost', protocol: 'http', headers: {} },
  });
}

describe('concurrent publishes of the same version', () => {
  test('refuses the second one and keeps the metadata of the first', async () => {
    const storage = await createStorage();
    const { getTarballStats, uploadTarball } = storage as any;
    const firstAdded = Promise.withResolvers<void>();
    const secondAdded = Promise.withResolvers<void>();
    let first: Promise<unknown> = Promise.resolve();

    // The second publish has passed the version check when the first one adds the version.
    vi.spyOn(storage as any, 'getTarballStats').mockImplementationOnce(async (...args) => {
      first = publish(storage, 'first');
      await firstAdded.promise;
      return getTarballStats.apply(storage, args);
    });
    // The tarball of the first publish is stored after the second one tried to add the version.
    vi.spyOn(storage as any, 'uploadTarball')
      .mockImplementationOnce(async (...args) => {
        firstAdded.resolve();
        await secondAdded.promise;
        return uploadTarball.apply(storage, args);
      })
      .mockImplementationOnce(async (...args) => {
        secondAdded.resolve();
        await first;
        return uploadTarball.apply(storage, args);
      });

    const second = publish(storage, 'second').finally(() => secondAdded.resolve());

    await expect(second).rejects.toMatchObject({ statusCode: HTTP_STATUS.CONFLICT });
    await expect(first).resolves.toBeDefined();
    const { versions } = await storage.getPackageLocalMetadata(pkgName);
    const { signal } = new AbortController();
    const stored = await buffer(
      await storage.getLocalTarball(pkgName, 'foo-1.0.0.tgz', { signal })
    );
    expect(versions['1.0.0'].dist.shasum).toBe(createHash('sha1').update(stored).digest('hex'));
  });
});
