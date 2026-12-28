import MockDate from 'mockdate';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { beforeAll, describe, expect, test, vi } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import { errorUtils } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';
import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { Manifest } from '@verdaccio/types';

import { Storage, applyManifestFilters } from '../../../src';
import { CachedPackages } from '../../../src/features/cached-packages';
import type { PluginStorage } from '../../../src/local-storage';
import { CACHED_NAMES_TTL_MS } from '../../../src/features/cached-packages/name-index';

beforeAll(async () => {
  await setup({});
});

describe('cached packages', () => {
  /** Builds a plugin search result with independently configurable publication status. */
  const searchItem = (name: string, verdaccioPrivate = false) => ({
    package: { name },
    verdaccioPrivate,
    verdaccioPkgCached: !verdaccioPrivate,
    score: { final: 1, detail: { maintenance: 0, popularity: 1, quality: 1 } },
  });

  /** Creates an isolated listing with controllable storage reads and manifest filters. */
  const setupCache = () => {
    const plugin = {
      get: vi.fn<PluginStorage['get']>().mockResolvedValue([]),
      search: vi.fn<PluginStorage['search']>().mockResolvedValue([]),
    };
    const source = {
      logger,
      filters: null as Storage['filters'],
      getPackageLocalMetadata: vi.fn<Storage['getPackageLocalMetadata']>(),
      applyFilters: vi.fn<Storage['applyFilters']>(async (manifest) => [manifest, []]),
    };
    const cache = new CachedPackages(plugin, source);
    return { cache, plugin, source };
  };

  /** Builds a versioned manifest without attachments for a local read or write. */
  const manifestWith = (name: string, version: string) =>
    ({ ...generatePackageMetadata(name, version), _attachments: {} }) as Manifest;

  test('does not scan or read manifests when the flag is off', async () => {
    const config = new Config({
      ...getDefaultConfig(),
      storage: mkdtempSync(join(tmpdir(), 'verdaccio-cached-')),
      flags: { cachedPackages: false },
    });
    const storage = new Storage(config, logger);
    await storage.init(config);
    const search = vi.spyOn(storage.localStorage.getStoragePlugin(), 'search');
    const read = vi.spyOn(storage, 'getPackageLocalMetadata');
    await expect(storage.getCachedPackageNames()).resolves.toEqual([]);
    await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([]);
    expect(search).not.toHaveBeenCalled();
    expect(read).not.toHaveBeenCalled();
  });

  test('drops the summary once the manifest is deleted even if the folder cleanup fails', async () => {
    const config = new Config({
      ...getDefaultConfig(),
      storage: mkdtempSync(join(tmpdir(), 'verdaccio-cached-')),
      flags: { cachedPackages: true },
    });
    const storage = new Storage(config, logger);
    await storage.init(config);
    const manifest = manifestWith('foo', '1.0.0');
    const handler = {
      readPackage: vi.fn().mockResolvedValue(manifest),
      savePackage: vi.fn().mockResolvedValue(undefined),
      deletePackage: vi.fn().mockResolvedValue(undefined),
      removePackage: vi.fn().mockRejectedValue(new Error('ENOTEMPTY')),
    };
    vi.spyOn(storage as any, 'getPrivatePackageStorage').mockReturnValue(handler);
    await (storage as any).writePackage('foo', manifest);
    await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toHaveLength(1);

    await expect(storage.removePackage('foo', manifest._rev, 'user')).rejects.toThrow('ENOTEMPTY');

    vi.spyOn(storage, 'getPackageLocalMetadata').mockRejectedValue(errorUtils.getNotFound());
    await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([]);
  });

  test('finishes a write without waiting for the listing', async () => {
    const config = new Config({
      ...getDefaultConfig(),
      storage: mkdtempSync(join(tmpdir(), 'verdaccio-cached-')),
      flags: { cachedPackages: true },
    });
    const storage = new Storage(config, logger);
    await storage.init(config);
    const manifest = manifestWith('foo', '1.0.0');
    const savePackage = vi.fn().mockResolvedValue(undefined);
    vi.spyOn(storage as any, 'getPrivatePackageStorage').mockReturnValue({ savePackage });
    const stalled = vi.fn(() => new Promise<Manifest>(() => {}));
    storage.filters = [{ filter_metadata: stalled }] as unknown as Storage['filters'];

    await (storage as any).writePackage('foo', manifest);

    expect(savePackage).toHaveBeenCalledTimes(1);
    expect(stalled).toHaveBeenCalledTimes(1);
  });

  describe('getNames', () => {
    test('should list only non-private packages, sorted', async () => {
      const { cache, plugin } = setupCache();
      plugin.get.mockResolvedValue(['published']);
      plugin.search.mockResolvedValue([
        searchItem('zeta'),
        searchItem('private-one', true),
        searchItem('published'),
        searchItem('@scope/alpha'),
      ]);

      await expect(cache.getNames()).resolves.toEqual(['@scope/alpha', 'zeta']);
    });

    test('allows a retry after the initial scan fails', async () => {
      const { cache, plugin } = setupCache();
      plugin.search
        .mockRejectedValueOnce(new Error('offline'))
        .mockResolvedValue([searchItem('foo')]);
      await expect(cache.getNames()).rejects.toThrow('offline');
      await expect(cache.getNames()).resolves.toEqual(['foo']);
    });

    test('should reuse one storage scan within the ttl', async () => {
      const { cache, plugin } = setupCache();
      const search = plugin.search.mockResolvedValue([searchItem('foo')]);

      await Promise.all([cache.getNames(), cache.getNames()]);
      await cache.getNames();
      expect(search).toHaveBeenCalledTimes(1);

      MockDate.set(Date.now() + CACHED_NAMES_TTL_MS + 1);
      try {
        await cache.getNames();
      } finally {
        MockDate.reset();
      }
      expect(search).toHaveBeenCalledTimes(2);
    });

    test('should return nothing when the storage plugin has no search', async () => {
      const { cache, plugin } = setupCache();
      Reflect.deleteProperty(plugin, 'search');

      await expect(cache.getNames()).resolves.toEqual([]);
    });

    test('should follow writes and removals without scanning the storage again', async () => {
      const { cache, plugin } = setupCache();
      const search = plugin.search.mockResolvedValue([searchItem('a'), searchItem('c')]);
      await expect(cache.getNames()).resolves.toEqual(['a', 'c']);

      await cache.remember('b', manifestWith('b', '1.0.0'));
      await expect(cache.getNames()).resolves.toEqual(['a', 'b', 'c']);

      cache.forget('c');
      await expect(cache.getNames()).resolves.toEqual(['a', 'b']);
      expect(search).toHaveBeenCalledTimes(1);
    });

    test('should keep changes made while the index is being scanned', async () => {
      const { cache, plugin } = setupCache();
      const scan = Promise.withResolvers<ReturnType<typeof searchItem>[]>();
      plugin.search.mockReturnValue(scan.promise);
      const pending = cache.getNames();
      await cache.remember('new', manifestWith('new', '1.0.0'));
      cache.forget('gone');
      scan.resolve([searchItem('gone'), searchItem('other')]);
      await expect(pending).resolves.toEqual(['new', 'other']);
      await expect(cache.getNames()).resolves.toEqual(['new', 'other']);
    });

    test('should not restore a removed name when an earlier write finishes indexing', async () => {
      const { cache, plugin } = setupCache();
      plugin.search.mockResolvedValue([searchItem('gone')]);
      await cache.getNames();

      const started = Promise.withResolvers<void>();
      const privatePackages = Promise.withResolvers<string[]>();
      plugin.get.mockImplementationOnce(() => {
        started.resolve();
        return privatePackages.promise;
      });
      const pending = cache.remember('gone', manifestWith('gone', '1.0.0'));
      await started.promise;
      cache.forget('gone');
      privatePackages.resolve([]);
      await pending;
      await expect(cache.getNames()).resolves.toEqual([]);
    });

    test('should not list a written package that is private', async () => {
      const { cache, plugin } = setupCache();
      plugin.get.mockResolvedValue(['mine']);
      plugin.search.mockResolvedValue([searchItem('a')]);
      await cache.getNames();

      await cache.remember('mine', manifestWith('mine', '1.0.0'));
      await expect(cache.getNames()).resolves.toEqual(['a']);
    });
  });

  describe('getSummaries', () => {
    test('should return only the listed fields of the latest version', async () => {
      const { cache, source } = setupCache();
      source.getPackageLocalMetadata.mockResolvedValue(manifestWith('foo', '1.0.0'));

      const [summary] = await cache.getSummaries(['foo']);
      expect(summary).toEqual(expect.objectContaining({ name: 'foo', version: '1.0.0' }));
      expect(summary).not.toHaveProperty('readme');
      expect(summary).not.toHaveProperty('dependencies');
      expect(Object.keys(summary.dist ?? {})).toEqual(['tarball', 'unpackedSize']);
    });

    test('should parse each packument once and reuse the summary', async () => {
      const { cache, source } = setupCache();
      const read = source.getPackageLocalMetadata.mockResolvedValue(manifestWith('foo', '1.0.0'));

      await cache.getSummaries(['foo']);
      await cache.getSummaries(['foo']);
      expect(read).toHaveBeenCalledTimes(1);
    });

    test('should take the summary from the manifest being written', async () => {
      const { cache, source } = setupCache();
      const read = source.getPackageLocalMetadata.mockResolvedValue(manifestWith('foo', '1.0.0'));

      await expect(cache.getSummaries(['foo'])).resolves.toEqual([
        expect.objectContaining({ version: '1.0.0' }),
      ]);
      await cache.remember('foo', manifestWith('foo', '2.0.0'));
      await expect(cache.getSummaries(['foo'])).resolves.toEqual([
        expect.objectContaining({ version: '2.0.0' }),
      ]);
      expect(read).toHaveBeenCalledTimes(1);
    });

    test('applies manifest filters on reads and writes', async () => {
      const { cache, source } = setupCache();
      const manifest = manifestWith('foo', '1.0.0');
      source.getPackageLocalMetadata.mockResolvedValue(manifest);
      source.filters = [{}] as unknown as Storage['filters'];
      source.applyFilters.mockResolvedValue([{ ...manifest, versions: {} }, []]);
      await expect(cache.getSummaries(['foo'])).resolves.toEqual([]);
      await cache.remember('foo', manifest);
      expect(source.applyFilters).toHaveBeenCalledTimes(2);
    });

    test.each(['read', 'write'])(
      'should filter again instead of keeping a version after a filter fails on a %s',
      async (operation) => {
        const { cache, source } = setupCache();
        const manifest = manifestWith('foo', '1.0.0');
        source.filters = [{}] as unknown as Storage['filters'];
        source.getPackageLocalMetadata.mockResolvedValue(manifest);
        source.applyFilters
          .mockResolvedValueOnce([manifest, [new Error('filter offline')]])
          .mockResolvedValue([{ ...manifest, versions: {} }, []]);

        if (operation === 'read') {
          await expect(cache.getSummaries(['foo'])).resolves.toHaveLength(1);
        } else {
          await cache.remember('foo', manifest);
        }

        await expect(cache.getSummaries(['foo'])).resolves.toEqual([]);
      }
    );

    test('should not list a package removed while a failing filter runs', async () => {
      const { cache, source } = setupCache();
      const filtered = Promise.withResolvers<[Manifest, any[]]>();
      const manifest = manifestWith('foo', '1.0.0');
      source.getPackageLocalMetadata.mockResolvedValue(manifest);
      source.applyFilters.mockReturnValue(filtered.promise);
      const pending = cache.getSummaries(['foo']);
      await vi.waitFor(() => expect(source.applyFilters).toHaveBeenCalled());
      cache.forget('foo');
      filtered.resolve([manifest, [new Error('filter offline')]]);

      await expect(pending).resolves.toEqual([]);
    });

    test('should take the summary before the writer changes the manifest', async () => {
      const { cache } = setupCache();
      const manifest = manifestWith('foo', '1.0.0');
      const pending = cache.remember('foo', manifest);
      manifest.versions = {};
      await pending;

      await expect(cache.getSummaries(['foo'])).resolves.toEqual([
        expect.objectContaining({ version: '1.0.0' }),
      ]);
    });

    test('keeps an in-place filter away from the manifest being written', async () => {
      const { cache, source } = setupCache();
      const filter = {
        filter_metadata: async (filtered: Manifest) => {
          for (const version of Object.values(filtered.versions)) {
            version.description = `filtered ${version.description}`;
          }
          return filtered;
        },
      };
      source.filters = [filter] as unknown as Storage['filters'];
      source.applyFilters.mockImplementation((written) =>
        applyManifestFilters(written, source.filters ?? [], logger)
      );
      const manifest = manifestWith('foo', '1.0.0');
      const description = manifest.versions['1.0.0'].description;

      await cache.remember('foo', manifest);

      expect(manifest.versions['1.0.0'].description).toEqual(description);
      await expect(cache.getSummaries(['foo'])).resolves.toEqual([
        expect.objectContaining({ description: `filtered ${description}` }),
      ]);
    });

    test('should skip manifests without a latest tag', async () => {
      const { cache, source } = setupCache();
      const manifest = manifestWith('foo', '1.0.0');
      manifest['dist-tags'] = {};
      source.getPackageLocalMetadata.mockResolvedValue(manifest);
      await expect(cache.getSummaries(['foo'])).resolves.toEqual([]);
    });

    test('should share reads between concurrent page requests', async () => {
      const { cache, source } = setupCache();
      const read = source.getPackageLocalMetadata.mockResolvedValue(manifestWith('foo', '1.0.0'));
      const pages = await Promise.all([cache.getSummaries(['foo']), cache.getSummaries(['foo'])]);
      expect(read).toHaveBeenCalledTimes(1);
      expect(pages[0]).toHaveLength(1);
      expect(pages[1]).toEqual(pages[0]);
    });

    /** Pauses a real cache miss until the test finishes a competing write or removal. */
    const pauseSummaryRead = async () => {
      const { cache, source } = setupCache();
      const started = Promise.withResolvers<void>();
      const reading = Promise.withResolvers<void>();
      source.getPackageLocalMetadata.mockImplementation(async () => {
        started.resolve();
        await reading.promise;
        return manifestWith('foo', '1.0.0');
      });
      const pending = cache.getSummaries(['foo']);
      await started.promise;
      return { cache, pending, finishRead: reading.resolve };
    };

    test('should drop an in-flight summary when the package is removed', async () => {
      const { cache, pending, finishRead } = await pauseSummaryRead();
      cache.forget('foo');
      finishRead();
      await expect(pending).resolves.toEqual([]);
    });

    test('should not let a read started before a write overwrite the written summary', async () => {
      const { cache, pending, finishRead } = await pauseSummaryRead();
      await cache.remember('foo', manifestWith('foo', '2.0.0'));
      finishRead();

      await expect(pending).resolves.toEqual([expect.objectContaining({ version: '2.0.0' })]);
      await expect(cache.getSummaries(['foo'])).resolves.toEqual([
        expect.objectContaining({ version: '2.0.0' }),
      ]);
    });

    test.each(['is empty', 'fails'])(
      'should return the summary written while an older read %s',
      async (outcome) => {
        const { cache, source } = setupCache();
        const read = Promise.withResolvers<Manifest>();
        source.getPackageLocalMetadata.mockReturnValueOnce(read.promise);
        const pending = cache.getSummaries(['foo']);
        await vi.waitFor(() => expect(source.getPackageLocalMetadata).toHaveBeenCalled());
        await cache.remember('foo', manifestWith('foo', '2.0.0'));
        if (outcome === 'fails') {
          read.reject(new Error('corrupt'));
        } else {
          read.resolve({ ...manifestWith('foo', '1.0.0'), versions: {}, 'dist-tags': {} });
        }

        await expect(pending).resolves.toEqual([expect.objectContaining({ version: '2.0.0' })]);
      }
    );

    test('should skip packages that cannot be read', async () => {
      const { cache, source } = setupCache();
      source.getPackageLocalMetadata.mockImplementation(async (name) => {
        if (name === 'broken') {
          throw new Error('corrupt');
        }
        return manifestWith(name, '1.0.0');
      });

      const summaries = await cache.getSummaries(['broken', 'foo']);
      expect(summaries.map((summary) => summary.name)).toEqual(['foo']);
    });
  });
});
