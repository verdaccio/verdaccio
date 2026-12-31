import nock from 'nock';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeAll, expect, test } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import { setup } from '@verdaccio/logger';
import { generateRemotePackageMetadata } from '@verdaccio/test-helper';
import type { Logger, Manifest } from '@verdaccio/types';

import { Storage } from '../src';

const UPLINK = 'https://fake.verdaccio.org';

let logger: Logger;
beforeAll(async () => {
  logger = await setup({ type: 'stdout', format: 'pretty', level: 'warn' });
});

afterEach(() => {
  nock.cleanAll();
});

test('stores an upstream deprecation of a cached version', async () => {
  const name = 'upstream-deprecation';
  const storagePath = fs.mkdtempSync(path.join(os.tmpdir(), '/verdaccio-storage-'));
  const config = new Config({
    ...getDefaultConfig(),
    storage: storagePath,
    uplinks: { ver: { url: UPLINK } },
    packages: { '**': { access: '$all', publish: '$all', proxy: ['ver'] } },
  } as any);
  const storage = new Storage(config, logger);
  await storage.init(config);
  const remote = generateRemotePackageMetadata(name, '1.0.0', UPLINK) as Manifest;
  await storage.updateVersionsNext(name, structuredClone(remote), 'ver');

  remote.versions['1.0.0'].deprecated = 'do not use';
  nock(UPLINK)
    .get(`/${name}`)
    .reply(200, remote as any);
  const cached = await storage.getPackageLocalMetadata(name);
  const [manifest] = await storage.syncUplinksMetadata(name, cached);

  expect(manifest?.versions['1.0.0'].deprecated).toBe('do not use');
  const stored = JSON.parse(fs.readFileSync(path.join(storagePath, name, 'package.json'), 'utf8'));
  expect(stored.versions['1.0.0'].deprecated).toBe('do not use');
});
