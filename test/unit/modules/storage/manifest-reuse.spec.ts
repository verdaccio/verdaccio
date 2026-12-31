import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import nock from 'nock';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { Manifest } from '@verdaccio/types';

import AppConfig from '../../../../src/lib/config';
import { setup } from '../../../../src/lib/logger';
import Storage from '../../../../src/lib/storage';
import configExample from '../../partials/config';

setup({});
const NAME = 'manifest-reuse';
const UPLINK = 'https://reuse.registry.test';

afterEach(() => {
  vi.restoreAllMocks();
  nock.cleanAll();
});

/** A storage with an expired cached package, whose plugin may support fingerprints. */
async function fixture(supported = true) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'verdaccio-manifest-reuse-'));
  const config = new AppConfig(
    configExample({
      storage: directory,
      uplinks: { npmjs: { url: UPLINK } },
      packages: { '**': { access: '$all', publish: '$authenticated', proxy: ['npmjs'] } },
    })
  );
  const storage = new Storage(config);
  await storage.init(config, []);
  const remote = generatePackageMetadata(NAME, '1.0.0') as Manifest;
  const filename = path.join(directory, NAME, 'package.json');
  const read = () => JSON.parse(fs.readFileSync(filename, 'utf8')) as Manifest;
  // like the plugin, replaces the file instead of writing into it
  const write = (manifest: Manifest) => {
    fs.writeFileSync(`${filename}.tmp`, JSON.stringify(manifest));
    fs.renameSync(`${filename}.tmp`, filename);
  };
  const refresh = () =>
    new Promise<Manifest>((resolve, reject) => {
      storage.getPackage({
        name: NAME,
        uplinksLook: true,
        keepUpLinkData: true,
        callback: (err, result) => (err ? reject(err) : resolve(result)),
      });
    });

  nock(UPLINK).get(`/${NAME}`).reply(200, remote, { etag: 'old' });
  await refresh();
  const cached = read();
  cached._uplinks.npmjs.fetched = 1;
  write(cached);

  const plugin = storage.localStorage.storagePlugin;
  const get = plugin.getPackageStorage.bind(plugin);
  const counter = { reads: 0 };
  vi.spyOn(plugin, 'getPackageStorage').mockImplementation((name) => {
    const handler = get(name);
    const original = handler.readPackage.bind(handler);
    handler.readPackage = (...args) => {
      counter.reads++;
      return original(...args);
    };
    handler.getPackageFingerprint = supported
      ? async () => {
          const { ino, size, mtimeNs } = fs.statSync(filename, { bigint: true });
          return `${ino}-${size}-${mtimeNs}`;
        }
      : undefined;
    return handler;
  });
  const withVersion = (version: string): Manifest => {
    const manifest = structuredClone(remote);
    const added = structuredClone(remote.versions['1.0.0']);
    added.dist.tarball = `${UPLINK}/${NAME}/-/${NAME}-${version}.tgz`;
    manifest.versions[version] = { ...added, version };
    return manifest;
  };
  return { read, write, refresh, counter, withVersion };
}

describe('refresh of a cached manifest', () => {
  test.each([
    [true, 1],
    [false, 2],
  ])('stores new versions, fingerprint support %s reads %s time(s)', async (supported, reads) => {
    const { read, refresh, counter, withVersion } = await fixture(supported);
    nock(UPLINK).get(`/${NAME}`).reply(200, withVersion('2.0.0'), { etag: 'new' });

    const manifest = await refresh();

    expect(counter.reads).toBe(reads);
    expect(Object.keys(manifest.versions)).toEqual(['1.0.0', '2.0.0']);
    const stored = read();
    expect(Object.keys(stored.versions)).toEqual(['1.0.0', '2.0.0']);
    expect(Object.keys(stored._distfiles)).toHaveLength(2);
    expect(stored._uplinks.npmjs.etag).toMatch('new');
    expect(stored._uplinks.npmjs.fetched).toBeGreaterThan(1);
  });

  test('stores the timestamp of a 304 without a second read', async () => {
    const { read, refresh, counter } = await fixture();
    nock(UPLINK).get(`/${NAME}`).reply(304);

    await refresh();

    expect(counter.reads).toBe(1);
    expect(read()._uplinks.npmjs.fetched).toBeGreaterThan(1);
  });

  test('keeps a version stored while the uplink was answering', async () => {
    const { read, write, refresh, counter, withVersion } = await fixture();
    nock(UPLINK)
      .get(`/${NAME}`)
      .reply(() => {
        const concurrent = read();
        concurrent.versions['3.0.0'] = { ...concurrent.versions['1.0.0'], version: '3.0.0' };
        write(concurrent);
        return [200, withVersion('2.0.0')];
      });

    await refresh();

    expect(counter.reads).toBe(2);
    expect(Object.keys(read().versions).sort()).toEqual(['1.0.0', '2.0.0', '3.0.0']);
  });
});
