import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { buffer } from 'node:stream/consumers';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import { generatePackageMetadataWithTarball, generateTarball } from '@verdaccio/test-helper';
import type { Logger, Version } from '@verdaccio/types';

import { Storage } from '../src';

const pkgName = 'foo';
const filename = 'foo-1.0.0.tgz';
const MB = 1024 * 1024;
const roots: string[] = [];

afterEach(async () => {
  await Promise.all(roots.splice(0).map((root) => fs.rm(root, { recursive: true, force: true })));
});

function createLogger(): Logger {
  const logger = {
    error: vi.fn(),
    info: vi.fn(),
    debug: vi.fn(),
    warn: vi.fn(),
    http: vi.fn(),
    trace: vi.fn(),
    fatal: vi.fn(),
    child: vi.fn(),
  } as unknown as Logger;
  vi.mocked(logger.child).mockReturnValue(logger);
  return logger;
}

async function publish(tarball: Buffer, dist: Partial<Version['dist']> = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'verdaccio-publish-stats-'));
  roots.push(root);
  const logger = createLogger();
  const config = new Config({
    ...getDefaultConfig(),
    storage: root,
    uplinks: {},
    packages: { '**': { access: '$all', publish: '$all' } },
  });
  const storage = new Storage(config, logger);
  await storage.init(config);
  const manifest = generatePackageMetadataWithTarball(pkgName, '1.0.0', tarball, '# foo');
  const { fileCount: _count, unpackedSize: _size, ...cleanDist } = manifest.versions['1.0.0'].dist;
  manifest.versions['1.0.0'].dist = { ...cleanDist, ...dist };
  const { signal } = new AbortController();
  await storage.updateManifest(manifest, {
    signal,
    name: pkgName,
    uplinksLook: false,
    revision: '1',
    requestOptions: { host: 'localhost', protocol: 'http', headers: {} },
  });
  const stored = await storage.getPackageLocalMetadata(pkgName);
  const storedTarball = await buffer(await storage.getLocalTarball(pkgName, filename, { signal }));
  return { dist: stored.versions['1.0.0'].dist, storedTarball, logger };
}

const createTarball = (size: number) =>
  generateTarball({ 'package/package.json': '{}', 'package/data.txt': 'a'.repeat(size) });

describe('publish tarball stats', () => {
  test('stores the file count and unpacked size', async () => {
    const { dist, logger } = await publish(await createTarball(100));

    expect(dist).toMatchObject({ fileCount: 2, unpackedSize: 102 });
    expect(logger.warn).not.toHaveBeenCalled();
  });

  test('publishes a tarball above the limit without stats and logs a warning', async () => {
    const tarball = await createTarball(200 * MB);
    const { dist, storedTarball, logger } = await publish(tarball);

    expect(dist).not.toHaveProperty('fileCount');
    expect(dist).not.toHaveProperty('unpackedSize');
    expect(storedTarball.equals(tarball)).toBe(true);
    expect(logger.warn).toHaveBeenCalledTimes(1);
    expect(logger.warn).toHaveBeenCalledWith(
      { name: pkgName, version: '1.0.0', maxSizeMB: 200 },
      expect.stringContaining('file count and unpacked size are omitted')
    );
  });

  test('omits both stats above the limit when the client sends only one', async () => {
    const { dist } = await publish(await createTarball(200 * MB), { fileCount: 2 });

    expect(dist).not.toHaveProperty('fileCount');
    expect(dist).not.toHaveProperty('unpackedSize');
  });

  test('keeps the stats sent by the client', async () => {
    const { dist, logger } = await publish(await createTarball(100), {
      fileCount: 7,
      unpackedSize: 999,
    });

    expect(dist).toMatchObject({ fileCount: 7, unpackedSize: 999 });
    expect(logger.warn).not.toHaveBeenCalled();
  });
});
