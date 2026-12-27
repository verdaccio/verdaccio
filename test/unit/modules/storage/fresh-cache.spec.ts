import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import nock from 'nock';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { Manifest } from '@verdaccio/types';

import AppConfig from '../../../../src/lib/config';
import { setup } from '../../../../src/lib/logger';
import Storage from '../../../../src/lib/storage';
import configExample from '../../partials/config';

setup({});
const NAME = 'fresh-cache';
const FIRST = 'https://first.registry.test';
const SECOND = 'https://second.registry.test';
const UNRELATED = 'https://unrelated.registry.test';

beforeEach(() => {
  vi.spyOn(Date, 'now').mockReturnValue(Date.parse('2026-01-01T00:00:00Z'));
});

afterEach(() => {
  vi.restoreAllMocks();
  nock.cleanAll();
});

function sync(storage: Storage, manifest: Manifest | null): Promise<Manifest> {
  return new Promise((resolve, reject) => {
    storage._syncUplinksMetadata(NAME, manifest as Manifest, {}, (err, result) => {
      if (err) reject(err);
      else resolve(result);
    });
  });
}

async function fixture() {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'verdaccio-fresh-cache-'));
  const config = new AppConfig(
    configExample({
      storage: directory,
      uplinks: { first: { url: FIRST }, second: { url: SECOND }, unrelated: { url: UNRELATED } },
      packages: { '**': { access: '$all', publish: '$authenticated', proxy: ['first', 'second'] } },
    })
  );
  const storage = new Storage(config);
  await storage.init(config, []);
  const remote = generatePackageMetadata(NAME, '1.0.0') as Manifest;
  nock(FIRST).get(`/${NAME}`).reply(200, remote, { etag: 'first-etag' });
  nock(SECOND).get(`/${NAME}`).reply(200, remote, { etag: 'second-etag' });
  await sync(storage, null);
  const filename = path.join(directory, NAME, 'package.json');
  const read = () => JSON.parse(fs.readFileSync(filename, 'utf8')) as Manifest;
  const write = (manifest: Manifest) => fs.writeFileSync(filename, JSON.stringify(manifest));
  const plugin = storage.localStorage.storagePlugin;
  const get = plugin.getPackageStorage.bind(plugin);
  const counter = { reads: 0 };
  vi.spyOn(plugin, 'getPackageStorage').mockImplementation((name) => {
    const handler = get(name);
    const original = handler.readPackage.bind(handler);
    vi.spyOn(handler, 'readPackage').mockImplementation((...args) => {
      counter.reads++;
      return original(...args);
    });
    return handler;
  });
  return { storage, read, write, filename, counter, remote };
}

describe('fresh uplink cache', () => {
  test('reads once when every uplink is fresh and applies response filters without writing', async () => {
    const { storage, filename, counter } = await fixture();
    const before = fs.readFileSync(filename, 'utf8');
    storage.filters = [
      { filter_metadata: async (manifest) => ({ ...manifest, readme: 'filtered' }) },
    ];

    const manifest = await new Promise<Manifest>((resolve, reject) => {
      storage.getPackage({
        name: NAME,
        keepUpLinkData: true,
        callback: (err, result) => {
          if (err) reject(err);
          else resolve(result);
        },
      });
    });

    expect(manifest.versions['1.0.0']).toBeDefined();
    expect(manifest.readme).toEqual('filtered');
    expect(counter.reads).toEqual(1);
    expect(fs.readFileSync(filename, 'utf8')).toEqual(before);
  });

  test.each(['first', 'second'])(
    'persists a 304 timestamp while %s is the expired uplink',
    async (expired) => {
      const { storage, read, write, counter } = await fixture();
      const cached = read();
      const fetched = Date.now() - 60 * 60 * 1000;
      cached._uplinks[expired].fetched = fetched;
      write(cached);
      nock(expired === 'first' ? FIRST : SECOND)
        .get(`/${NAME}`)
        .reply(304);

      const manifest = await sync(storage, cached);

      expect(manifest.versions['1.0.0']).toBeDefined();
      expect(read()._uplinks[expired].fetched).toBeGreaterThan(fetched);
      expect(counter.reads).toEqual(1);
    }
  );

  test('rereads after a remote update and retains a concurrent local version', async () => {
    const { storage, read, write, counter, remote } = await fixture();
    const cached = read();
    cached._uplinks.first.fetched = Date.now() - 60 * 60 * 1000;
    write(cached);
    nock(FIRST)
      .get(`/${NAME}`)
      .reply(() => {
        const concurrent = read();
        concurrent.versions['3.0.0'] = { ...concurrent.versions['1.0.0'], version: '3.0.0' };
        write(concurrent);
        return [
          200,
          {
            ...remote,
            versions: {
              ...remote.versions,
              '2.0.0': { ...remote.versions['1.0.0'], version: '2.0.0' },
            },
          },
        ];
      });

    const manifest = await sync(storage, cached);

    expect(Object.keys(manifest.versions).sort()).toEqual(['1.0.0', '2.0.0', '3.0.0']);
    expect(read().versions).toEqual(JSON.parse(JSON.stringify(manifest.versions)));
    expect(counter.reads).toEqual(1);
  });

  test.each([
    ['first', 0, 50],
    ['last', 50, 0],
  ])(
    'merges a new version and a 304 timestamp when the 304 arrives %s',
    async (_order, notModifiedDelay, updateDelay) => {
      const { storage, read, write, counter, remote } = await fixture();
      const cached = read();
      const fetched = Date.now() - 60 * 60 * 1000;
      cached._uplinks.first.fetched = fetched;
      cached._uplinks.second.fetched = fetched;
      write(cached);
      nock(FIRST).get(`/${NAME}`).delay(notModifiedDelay).reply(304);
      nock(SECOND)
        .get(`/${NAME}`)
        .delay(updateDelay)
        .reply(
          200,
          {
            ...remote,
            versions: {
              ...remote.versions,
              '2.0.0': { ...remote.versions['1.0.0'], version: '2.0.0' },
            },
          },
          { etag: 'second-etag-updated' }
        );

      const manifest = await sync(storage, cached);

      expect(Object.keys(manifest.versions).sort()).toEqual(['1.0.0', '2.0.0']);
      const stored = read();
      expect(Object.keys(stored.versions).sort()).toEqual(['1.0.0', '2.0.0']);
      expect(stored._uplinks.first).toEqual({ etag: 'first-etag', fetched: Date.now() });
      expect(stored._uplinks.second).toEqual({ etag: 'second-etag-updated', fetched: Date.now() });
      expect(counter.reads).toEqual(1);
    }
  );

  test('requests an uplink that was never cached while the other one is fresh', async () => {
    const { storage, read, write, counter } = await fixture();
    const cached = read();
    delete cached._uplinks.second;
    write(cached);
    const request = nock(SECOND).get(`/${NAME}`).reply(404);

    const manifest = await sync(storage, cached);

    expect(request.isDone()).toBe(true);
    expect(manifest.versions['1.0.0']).toBeDefined();
    expect(read()._uplinks).toEqual(cached._uplinks);
    expect(counter.reads).toEqual(1);
  });

  test('ignores an expired uplink that the package does not use', async () => {
    const { storage, read, write, counter } = await fixture();
    const cached = read();
    cached._uplinks.unrelated = { etag: 'unrelated-etag', fetched: 0 };
    write(cached);
    const request = nock(UNRELATED).get(`/${NAME}`).reply(304);

    const manifest = await sync(storage, cached);

    expect(request.isDone()).toBe(false);
    expect(manifest.versions['1.0.0']).toBeDefined();
    expect(counter.reads).toEqual(0);
  });

  test('retains cached versions and reports an expired uplink failure', async () => {
    const { storage, read, write, counter } = await fixture();
    const cached = read();
    cached._uplinks.first.fetched = Date.now() - 60 * 60 * 1000;
    write(cached);
    nock(FIRST).get(`/${NAME}`).reply(404);

    const errors = await new Promise<any[]>((resolve, reject) => {
      storage._syncUplinksMetadata(NAME, cached, {}, (err, manifest, uplinkErrors) => {
        if (err) return reject(err);
        expect(manifest.versions['1.0.0']).toBeDefined();
        resolve(uplinkErrors);
      });
    });

    expect(errors[0][0].statusCode).toEqual(404);
    expect(read()._uplinks.first).toEqual(cached._uplinks.first);
    expect(counter.reads).toEqual(1);
  });
});
