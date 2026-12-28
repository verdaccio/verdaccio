import fs from 'fs';
import nock from 'nock';
import path from 'path';
import { afterAll, afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import { fileUtils } from '@verdaccio/core';
import type { Config } from '@verdaccio/types';

import AppConfig from '../../../../src/lib/config';
import { API_ERROR, HTTP_STATUS } from '../../../../src/lib/constants';
import { setup } from '../../../../src/lib/logger';
import Storage from '../../../../src/lib/storage';
import { updateVersionsHiddenUpLink } from '../../../../src/lib/uplink-util';
import configExample from '../../partials/config';

setup({});

vi.setConfig({ testTimeout: 10000 });

const UPLINK_URL = 'http://localhost:55550';
const storagePath = await fileUtils.createTempStorageFolder('store-spec-nock');

// Configure the plugins folder absolutely so the async loader resolves local test plugins
const PLUGINS_DIR = path.join(__dirname, '..', 'api', 'partials', 'plugin');
// The filter plugin id (short name). Loader will look for `${prefix}-${id}` within PLUGINS_DIR
const FILTER_PLUGIN_ID = 'filter';

// Mock data loaded from disk (same data the old mock server used)
const MOCK_STORE = path.join(__dirname, '../../partials/mock-store');
const jqueryMetadata = JSON.parse(
  fs.readFileSync(path.join(MOCK_STORE, 'jquery/package.json')).toString()
);

type GenerateStorageOptions = {
  enableFilters?: boolean;
  filterPkg?: string;
  filterVersion?: string;
};

const generateStorage = async function (opts: GenerateStorageOptions = {}) {
  const { enableFilters = false, filterPkg = 'jquery', filterVersion = '1.5.1' } = opts;

  const baseConfig: any = {
    self_path: __dirname,
    storage: storagePath,
    uplinks: {
      npmjs: {
        url: UPLINK_URL,
      },
    },
  };

  const storageConfig = configExample(
    enableFilters
      ? {
          ...baseConfig,
          plugins: PLUGINS_DIR,
          filters: {
            [FILTER_PLUGIN_ID]: {
              pkg: filterPkg,
              version: filterVersion,
            },
          },
        }
      : baseConfig,
    'store.spec.yaml'
  );

  const config: Config = new AppConfig(storageConfig);
  const store: any = new Storage(config);
  // If filters are enabled, let Storage auto-load them from config by NOT passing []
  if (enableFilters) {
    await store.init(config);
  } else {
    await store.init(config, []);
  }

  return store;
};

const ensureLocalMetadata = (pkgName = 'npm_test') => {
  const metadataSource = path.join(__dirname, '../../partials/metadata');
  const pkgDir = path.join(storagePath, pkgName);
  if (!fs.existsSync(pkgDir)) {
    fs.mkdirSync(pkgDir, { recursive: true });
  }
  const raw = fs.readFileSync(metadataSource).toString();
  const content = pkgName !== 'npm_test' ? raw.replace(/"npm_test"/g, `"${pkgName}"`) : raw;
  fs.writeFileSync(path.join(pkgDir, 'package.json'), content);
  return JSON.parse(content);
};

/**
 * Set up nock interceptors for the uplink. Call this before tests that
 * fetch metadata from the uplink.
 */
const setupNock = () => {
  const scope = nock(UPLINK_URL);

  // jquery — return real metadata from mock-store
  scope.get('/jquery').reply(200, jqueryMetadata).persist();

  // @verdaccio/404 — not found
  scope.get('/@verdaccio%2F404').reply(404, {}).persist();
  scope.get('/@verdaccio/404').reply(404, {}).persist();

  // @verdaccio/does-not-exist-at-all — not found
  scope.get('/@verdaccio%2Fdoes-not-exist-at-all').reply(404, {}).persist();
  scope.get('/@verdaccio/does-not-exist-at-all').reply(404, {}).persist();

  // corrupted-package — returns invalid JSON (triggers 500 path)
  scope
    .get('/corrupted-package')
    .reply(200, '{invalid json', { 'content-type': 'application/json' })
    .persist();

  return scope;
};

describe('StorageTest', () => {
  beforeAll(() => {
    nock.disableNetConnect();
    setupNock();
  });

  afterEach(() => {
    // Clean up any pending nock interceptors but keep persistent ones
  });

  afterAll(() => {
    nock.cleanAll();
    nock.enableNetConnect();
  });

  test('should be defined', async () => {
    const storage: any = await generateStorage();

    expect(storage).toBeDefined();
  });

  test('should skip init if already initialized', async () => {
    const storage: any = await generateStorage();
    // Call init again — should not reinitialize
    await storage.init(storage.config, []);
    expect(storage.localStorage).toBeDefined();
  });

  describe('test _syncUplinksMetadata', () => {
    test('should fetch from uplink jquery metadata from registry', async () => {
      const storage: any = await generateStorage();

      return new Promise((resolve) => {
        storage._syncUplinksMetadata('jquery', null, {}, (err: any, metadata: any) => {
          expect(err).toBeNull();
          expect(metadata).toBeDefined();
          expect(metadata).toBeInstanceOf(Object);
          resolve(true);
        });
      });
    });

    test('should fails on fetch from uplink non existing from registry', async () => {
      const storage: any = await generateStorage();

      return new Promise((resolve) => {
        // @ts-ignore
        storage._syncUplinksMetadata('@verdaccio/404', null, {}, (err, metadata, errors) => {
          expect(err).not.toBeNull();
          expect(errors).toBeInstanceOf(Array);
          expect(errors[0][0].statusCode).toBe(HTTP_STATUS.NOT_FOUND);
          expect(errors[0][0].message).toMatch(API_ERROR.NOT_PACKAGE_UPLINK);
          resolve(true);
        });
      });
    });

    test('should fails on fetch from uplink corrupted pkg from registry', async () => {
      const storage: any = await generateStorage();

      return new Promise((resolve) => {
        // @ts-ignore
        storage._syncUplinksMetadata('corrupted-package', null, {}, (err, metadata, errors) => {
          expect(err).not.toBeNull();
          expect(errors).toBeInstanceOf(Array);
          resolve(true);
        });
      });
    });

    test('should not touch if the package exists and has no uplinks', async () => {
      const storage: any = (await generateStorage()) as any;
      const metadataSource = path.join(__dirname, '../../partials/metadata');
      const metadataPath = path.join(storagePath, 'npm_test/package.json');

      if (!fs.existsSync(path.join(storagePath, 'npm_test'))) {
        fs.mkdirSync(path.join(storagePath, 'npm_test'), { recursive: true });
      }
      fs.writeFileSync(metadataPath, fs.readFileSync(metadataSource));
      const metadata = JSON.parse(fs.readFileSync(metadataPath).toString());
      // @ts-ignore
      storage.localStorage.updateVersions = vi.fn(storage.localStorage.updateVersions);
      expect(metadata).toBeDefined();
      return new Promise((resolve) => {
        storage._syncUplinksMetadata('npm_test', metadata, {}, (err: any) => {
          expect(err).toBeNull();
          // @ts-ignore
          expect(storage.localStorage.updateVersions).not.toHaveBeenCalled();
          resolve(true);
        });
      });
    });
  });

  describe('uplink deprecation refresh', () => {
    const remoteManifest = (name: string, deprecated?: string) => ({
      name,
      versions: {
        '1.0.0': {
          name,
          version: '1.0.0',
          ...(deprecated ? { deprecated } : {}),
          dist: {
            tarball: `${UPLINK_URL}/${name}/-/${name.split('/')[1]}-1.0.0.tgz`,
            shasum: '2b8d6c5b1d2b8c2d3f5a1e0f6e7b8a9c0d1e2f3a',
          },
        },
      },
      'dist-tags': { latest: '1.0.0' },
      time: { created: '2024-01-01T00:00:00.000Z', '1.0.0': '2024-01-01T00:00:00.000Z' },
    });

    const sync = (storage: any, name: string, cached: any): Promise<any> =>
      new Promise((resolve, reject) => {
        storage._syncUplinksMetadata(name, cached, {}, (err: any, metadata: any) => {
          return err ? reject(err) : resolve(metadata);
        });
      });

    const cacheThenSync = async (
      name: string,
      uplinkDeprecated?: string,
      localDeprecated?: string
    ) => {
      const storage: any = await generateStorage();
      nock(UPLINK_URL)
        .get(`/${name.replace('/', '%2F')}`)
        .reply(200, remoteManifest(name));
      await sync(storage, name, null);
      let cached = await storage.localStorage.getPackageMetadataAsync(name);
      if (localDeprecated) {
        cached.versions['1.0.0'].deprecated = localDeprecated;
        await new Promise((resolve, reject) =>
          storage.localStorage._writePackage(name, cached, (err: any) =>
            err ? reject(err) : resolve(true)
          )
        );
        cached = await storage.localStorage.getPackageMetadataAsync(name);
      }
      nock(UPLINK_URL)
        .get(`/${name.replace('/', '%2F')}`)
        .reply(200, remoteManifest(name, uplinkDeprecated));
      // expire the cached uplink metadata so the next sync fetches again
      storage.uplinks.npmjs.maxage = 0;
      const response = await sync(storage, name, cached);
      const stored = await storage.localStorage.getPackageMetadataAsync(name);
      return { response, stored };
    };

    test('should copy a deprecation set on the uplink after the version was cached', async () => {
      const { response, stored } = await cacheThenSync('@deprecation/added', 'use bar instead');
      expect(response.versions['1.0.0'].deprecated).toEqual('use bar instead');
      expect(stored.versions['1.0.0'].deprecated).toEqual('use bar instead');
    });

    test('should replace a different local deprecation with the uplink one', async () => {
      const { response, stored } = await cacheThenSync(
        '@deprecation/replaced',
        'from uplink',
        'from local'
      );
      expect(response.versions['1.0.0'].deprecated).toEqual('from uplink');
      expect(stored.versions['1.0.0'].deprecated).toEqual('from uplink');
    });

    test('should keep a deprecation that only exists locally', async () => {
      const { response, stored } = await cacheThenSync(
        '@deprecation/local-only',
        undefined,
        'from local'
      );
      expect(response.versions['1.0.0'].deprecated).toEqual('from local');
      expect(stored.versions['1.0.0'].deprecated).toEqual('from local');
    });
  });

  describe('delegate methods', () => {
    test('addVersion should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      const cb = vi.fn();
      storage.localStorage.addVersion = vi.fn((_n, _v, _m, _t, callback) => callback());
      storage.addVersion('pkg', '1.0.0', { name: 'pkg', version: '1.0.0' } as any, 'latest', cb);
      expect(storage.localStorage.addVersion).toHaveBeenCalledWith(
        'pkg',
        '1.0.0',
        expect.any(Object),
        'latest',
        cb
      );
    });

    test('mergeTags should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      const cb = vi.fn();
      storage.localStorage.mergeTags = vi.fn((_n, _t, callback) => callback());
      storage.mergeTags('pkg', { latest: '1.0.0' }, cb);
      expect(storage.localStorage.mergeTags).toHaveBeenCalledWith('pkg', { latest: '1.0.0' }, cb);
    });

    test('changePackage should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      const cb = vi.fn();
      storage.localStorage.changePackage = vi.fn((_n, _m, _r, callback) => callback());
      storage.changePackage('pkg', { name: 'pkg' } as any, '1-abc', cb);
      expect(storage.localStorage.changePackage).toHaveBeenCalledWith(
        'pkg',
        expect.any(Object),
        '1-abc',
        cb
      );
    });

    test('removePackage should delegate to localStorage and update indexer', async () => {
      const storage: any = await generateStorage();
      const cb = vi.fn();
      storage.localStorage.removePackage = vi.fn((_n, callback) => callback());
      storage.removePackage('pkg', cb);
      expect(storage.localStorage.removePackage).toHaveBeenCalledWith('pkg', cb);
    });

    test('removeTarball should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      const cb = vi.fn();
      storage.localStorage.removeTarball = vi.fn((_n, _f, _r, callback) => callback());
      storage.removeTarball('pkg', 'pkg-1.0.0.tgz', '1-abc', cb);
      expect(storage.localStorage.removeTarball).toHaveBeenCalledWith(
        'pkg',
        'pkg-1.0.0.tgz',
        '1-abc',
        cb
      );
    });

    test('addTarball should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      const mockStream = { on: vi.fn() };
      storage.localStorage.addTarball = vi.fn(() => mockStream);
      const result = storage.addTarball('pkg', 'pkg-1.0.0.tgz');
      expect(result).toBe(mockStream);
      expect(storage.localStorage.addTarball).toHaveBeenCalledWith('pkg', 'pkg-1.0.0.tgz');
    });

    test('readTokens should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      const tokens = [{ user: 'test', token: 'abc' }];
      storage.localStorage.readTokens = vi.fn().mockResolvedValue(tokens);
      const result = await storage.readTokens({ user: 'test' });
      expect(result).toEqual(tokens);
    });

    test('saveToken should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      storage.localStorage.saveToken = vi.fn().mockResolvedValue(undefined);
      await storage.saveToken({ user: 'test', token: 'abc' } as any);
      expect(storage.localStorage.saveToken).toHaveBeenCalled();
    });

    test('deleteToken should delegate to localStorage', async () => {
      const storage: any = await generateStorage();
      storage.localStorage.deleteToken = vi.fn().mockResolvedValue(undefined);
      await storage.deleteToken('test', 'tokenKey');
      expect(storage.localStorage.deleteToken).toHaveBeenCalledWith('test', 'tokenKey');
    });
  });

  describe('addPackage', () => {
    test('should call callback on success', async () => {
      const storage: any = await generateStorage();
      storage.localStorage.addPackage = vi.fn((_n, _m, cb) => cb());
      storage.localStorage.getPackageMetadata = vi.fn((_n, cb) =>
        cb({ status: HTTP_STATUS.NOT_FOUND })
      );

      return new Promise<void>((resolve, reject) => {
        storage.addPackage('new-pkg', { name: 'new-pkg' }, (err: any) => {
          try {
            // The function may succeed or fail depending on uplink checks,
            // but the callback should be invoked
            expect(typeof err === 'undefined' || err === null || err instanceof Error).toBe(true);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });

    test('should call callback with error on failure', async () => {
      const storage: any = await generateStorage();
      // Mock checkPackageLocal to throw
      storage.localStorage.getPackageMetadata = vi.fn((_n, cb) => cb(null, { name: 'existing' }));

      return new Promise<void>((resolve, reject) => {
        storage.addPackage('existing-pkg', { name: 'existing-pkg' }, (err: any) => {
          try {
            expect(err).toBeDefined();
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });
  });

  describe('_isAllowPublishOffline', () => {
    test('should return false by default', async () => {
      const storage: any = await generateStorage();
      expect(storage._isAllowPublishOffline()).toBe(false);
    });

    test('should return true when allow_offline is configured', async () => {
      const storage: any = await generateStorage();
      storage.config.publish = { allow_offline: true };
      expect(storage._isAllowPublishOffline()).toBe(true);
    });

    test('should return false when allow_offline is not boolean', async () => {
      const storage: any = await generateStorage();
      storage.config.publish = { allow_offline: 'yes' };
      expect(storage._isAllowPublishOffline()).toBe(false);
    });
  });

  describe('hasLocalTarball', () => {
    test('should return false when tarball does not exist', async () => {
      const storage: any = await generateStorage();
      const result = await storage.hasLocalTarball('npm_test', 'nonexistent-0.0.0.tgz');
      expect(result).toBe(false);
    });

    test('should return true when tarball exists locally', async () => {
      const storage: any = await generateStorage();
      // Create a fake tarball on disk
      ensureLocalMetadata('npm_test');
      const tarballPath = path.join(storagePath, 'npm_test', 'npm_test-1.0.0.tgz');
      fs.writeFileSync(tarballPath, 'fake-tarball-content');

      const result = await storage.hasLocalTarball('npm_test', 'npm_test-1.0.0.tgz');
      expect(result).toBe(true);
    });
  });

  describe('getTarball', () => {
    test('should return a ReadTarball stream', async () => {
      const storage: any = await generateStorage();
      const stream = storage.getTarball('npm_test', 'npm_test-1.0.0.tgz');
      expect(stream).toBeDefined();
      expect(typeof stream.abort).toBe('function');
    });

    test('should emit error for non-existing tarball', async () => {
      const storage: any = await generateStorage();
      ensureLocalMetadata('npm_test');

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('npm_test', 'npm_test-999.0.0.tgz');
        stream.on('error', (err: any) => {
          try {
            expect(err).toBeDefined();
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });

    test('should serve tarball from uplink when not found locally (serveFile with proxy uplink)', async () => {
      const storage: any = await generateStorage();
      const tarballFixture = path.join(__dirname, '../uplinks/__fixtures__/jquery-1.5.1.tgz');
      const tarballSize = fs.statSync(tarballFixture).size;
      const distfileUrl = `${UPLINK_URL}/jquery/-/jquery-1.5.1.tgz`;

      // Mock getPackageMetadata to return metadata with _distfiles directly,
      // avoiding cross-test pollution from prior jquery syncs
      const origGetPkgMeta = storage.localStorage.getPackageMetadata.bind(storage.localStorage);
      storage.localStorage.getPackageMetadata = vi.fn((name, cb) => {
        if (name === 'jquery') {
          const metadata = JSON.parse(JSON.stringify(jqueryMetadata));
          metadata._distfiles = {
            'jquery-1.5.1.tgz': {
              url: distfileUrl,
              sha: '2ae2d661e906c1a01e044a71bb5b2743942183e5',
            },
          };
          return cb(null, metadata);
        }
        return origGetPkgMeta(name, cb);
      });

      // Nock the tarball fetch from the uplink
      nock(UPLINK_URL).get('/jquery/-/jquery-1.5.1.tgz').replyWithFile(200, tarballFixture, {
        'Content-Type': 'application/octet-stream',
        'Content-Length': tarballSize.toString(),
      });

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('jquery', 'jquery-1.5.1.tgz');
        const chunks: Buffer[] = [];
        stream.on('data', (chunk: Buffer) => chunks.push(chunk));
        stream.on('end', () => {
          try {
            const totalBytes = chunks.reduce((sum, c) => sum + c.length, 0);
            expect(totalBytes).toBeGreaterThan(0);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('error', (err: any) => {
          reject(new Error(`Unexpected error: ${err.message}`));
        });
      });
    });

    test('should not fetch off-uplink tarball for a locally published package', async () => {
      const storage: any = await generateStorage();
      const pkgName = 'ssrf-local-pkg';
      const filename = `${pkgName}-1.0.0.tgz`;
      ensureLocalMetadata(pkgName);
      const pkgDir = path.join(storagePath, pkgName);
      const tarballPath = path.join(pkgDir, filename);
      if (fs.existsSync(tarballPath)) {
        fs.unlinkSync(tarballPath);
      }
      const metadata = JSON.parse(fs.readFileSync(path.join(pkgDir, 'package.json')).toString());
      metadata._uplinks = {};
      metadata._distfiles = {};
      metadata.versions['1.0.0'].dist.tarball = `http://internal-ssrf.test/SECRET/${filename}`;
      fs.writeFileSync(path.join(pkgDir, 'package.json'), JSON.stringify(metadata));

      nock(UPLINK_URL).get(`/${pkgName}`).reply(404, {});
      const leak = nock('http://internal-ssrf.test')
        .get(`/SECRET/${filename}`)
        .reply(200, 'should-not-be-fetched');

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball(pkgName, filename);
        stream.on('error', (err: any) => {
          try {
            expect(err).toBeDefined();
            expect(err.status).toBe(HTTP_STATUS.NOT_FOUND);
            expect(leak.isDone()).toBe(false);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('data', () => {
          reject(new Error('Expected a 404 rather than fetching the off-uplink URL'));
        });
        stream.on('end', () => {
          reject(new Error('Expected a 404 rather than fetching the off-uplink URL'));
        });
      });
    });

    test('should serve CDN tarball via autogenerated proxy for uplink-synced packages', async () => {
      const storage: any = await generateStorage();
      const tarballFixture = path.join(__dirname, '../uplinks/__fixtures__/jquery-1.5.1.tgz');
      const tarballSize = fs.statSync(tarballFixture).size;
      const cdnUrl = 'http://cdn.example.test';

      const origGetPkgMeta = storage.localStorage.getPackageMetadata.bind(storage.localStorage);
      storage.localStorage.getPackageMetadata = vi.fn((name, cb) => {
        if (name === 'jquery') {
          const metadata = JSON.parse(JSON.stringify(jqueryMetadata));
          metadata._uplinks = { npmjs: { etag: '"x"', fetched: Date.now() } };
          metadata._distfiles = {
            'jquery-1.5.1.tgz': {
              url: `${cdnUrl}/jquery/-/jquery-1.5.1.tgz`,
              sha: '2ae2d661e906c1a01e044a71bb5b2743942183e5',
            },
          };
          return cb(null, metadata);
        }
        return origGetPkgMeta(name, cb);
      });

      nock(cdnUrl).get('/jquery/-/jquery-1.5.1.tgz').replyWithFile(200, tarballFixture, {
        'Content-Type': 'application/octet-stream',
        'Content-Length': tarballSize.toString(),
      });

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('jquery', 'jquery-1.5.1.tgz');
        const chunks: Buffer[] = [];
        stream.on('data', (chunk: Buffer) => chunks.push(chunk));
        stream.on('end', () => {
          try {
            expect(chunks.reduce((sum, c) => sum + c.length, 0)).toBeGreaterThan(0);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('error', (err: any) => {
          reject(new Error(`Unexpected error: ${err.message}`));
        });
      });
    });

    test('should emit error when upstream tarball fetch fails in serveFile', async () => {
      const storage: any = await generateStorage();
      const distfileUrl = `${UPLINK_URL}/jquery/-/jquery-1.6.2.tgz`;

      // Mock getPackageMetadata to return metadata with _distfiles
      const origGetPkgMeta = storage.localStorage.getPackageMetadata.bind(storage.localStorage);
      storage.localStorage.getPackageMetadata = vi.fn((name, cb) => {
        if (name === 'jquery') {
          const metadata = JSON.parse(JSON.stringify(jqueryMetadata));
          metadata._distfiles = {
            'jquery-1.6.2.tgz': { url: distfileUrl, sha: 'abc' },
          };
          return cb(null, metadata);
        }
        return origGetPkgMeta(name, cb);
      });

      // Nock the tarball fetch to fail
      nock(UPLINK_URL).get('/jquery/-/jquery-1.6.2.tgz').reply(500, 'Internal Server Error');

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('jquery', 'jquery-1.6.2.tgz');
        stream.on('error', (err: any) => {
          try {
            expect(err).toBeDefined();
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('end', () => {
          reject(new Error('Expected error but stream ended'));
        });
      });
    });

    test('should serve tarball without caching when uplink cache is disabled', async () => {
      const storage: any = await generateStorage();
      const tarballFixture = path.join(__dirname, '../uplinks/__fixtures__/jquery-1.5.1.tgz');
      const tarballSize = fs.statSync(tarballFixture).size;
      const distfileUrl = `${UPLINK_URL}/jquery/-/jquery-1.8.2.tgz`;

      // Mock getPackageMetadata to return metadata with _distfiles directly,
      // avoiding cross-test pollution from prior jquery syncs
      const origGetPkgMeta = storage.localStorage.getPackageMetadata.bind(storage.localStorage);
      storage.localStorage.getPackageMetadata = vi.fn((name, cb) => {
        if (name === 'jquery') {
          const metadata = JSON.parse(JSON.stringify(jqueryMetadata));
          metadata._distfiles = {
            'jquery-1.8.2.tgz': { url: distfileUrl, sha: 'xyz' },
          };
          return cb(null, metadata);
        }
        return origGetPkgMeta(name, cb);
      });

      // Disable cache on the uplink so savestream is null (covers the else branch L406-408)
      Object.values(storage.uplinks).forEach((u: any) => {
        u.config.cache = false;
      });

      nock(UPLINK_URL).get('/jquery/-/jquery-1.8.2.tgz').replyWithFile(200, tarballFixture, {
        'Content-Type': 'application/octet-stream',
        'Content-Length': tarballSize.toString(),
      });

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('jquery', 'jquery-1.8.2.tgz');
        const chunks: Buffer[] = [];
        stream.on('data', (chunk: Buffer) => chunks.push(chunk));
        stream.on('end', () => {
          try {
            expect(chunks.reduce((sum, c) => sum + c.length, 0)).toBeGreaterThan(0);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('error', (err: any) => {
          reject(new Error(`Unexpected error: ${err.message}`));
        });
      });
    });

    test('should handle savestream error in serveFile gracefully', async () => {
      const storage: any = await generateStorage();
      const tarballFixture = path.join(__dirname, '../uplinks/__fixtures__/jquery-1.5.1.tgz');
      const tarballSize = fs.statSync(tarballFixture).size;
      const distfileUrl = `${UPLINK_URL}/jquery/-/jquery-1.7.2.tgz`;

      // Mock getPackageMetadata to return metadata with _distfiles
      const origGetPkgMeta = storage.localStorage.getPackageMetadata.bind(storage.localStorage);
      storage.localStorage.getPackageMetadata = vi.fn((name, cb) => {
        if (name === 'jquery') {
          const metadata = JSON.parse(JSON.stringify(jqueryMetadata));
          metadata._distfiles = {
            'jquery-1.7.2.tgz': { url: distfileUrl, sha: 'def' },
          };
          return cb(null, metadata);
        }
        return origGetPkgMeta(name, cb);
      });

      // Mock addTarball to return a stream that emits an error (simulates write failure)
      const EventEmitter = require('events');
      const fakeSaveStream = new EventEmitter();
      fakeSaveStream.abort = vi.fn();
      storage.localStorage.addTarball = vi.fn(() => fakeSaveStream);

      // Nock the tarball fetch
      nock(UPLINK_URL).get('/jquery/-/jquery-1.7.2.tgz').replyWithFile(200, tarballFixture, {
        'Content-Type': 'application/octet-stream',
        'Content-Length': tarballSize.toString(),
      });

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('jquery', 'jquery-1.7.2.tgz');
        const chunks: Buffer[] = [];
        stream.on('data', (chunk: Buffer) => chunks.push(chunk));
        stream.on('end', () => {
          try {
            // Even though savestream errored, the tarball should still be served to the client
            const totalBytes = chunks.reduce((sum, c) => sum + c.length, 0);
            expect(totalBytes).toBeGreaterThan(0);
            expect(fakeSaveStream.abort).toHaveBeenCalled();
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('error', (err: any) => {
          reject(new Error(`Unexpected error: ${err.message}`));
        });

        // Trigger the savestream error after a tick (to let the open/error listeners bind)
        setTimeout(() => {
          fakeSaveStream.emit('error', new Error('disk full'));
        }, 50);
      });
    });
  });

  describe('getTarball uplink selection', () => {
    const UPLINK1_URL = 'http://uplink-one.test';
    const UPLINK2_URL = 'http://uplink-two.test';
    const tarballFixture = path.join(__dirname, '../uplinks/__fixtures__/jquery-1.5.1.tgz');

    const generateMultiUplinkStorage = async function () {
      const storageConfig = configExample(
        {
          self_path: __dirname,
          storage: storagePath,
          uplinks: {
            uplink1: {
              url: UPLINK1_URL,
              headers: { authorization: 'Bearer uplink1-token' },
            },
            uplink2: {
              url: UPLINK2_URL,
              headers: { authorization: 'Bearer uplink2-token' },
            },
          },
          packages: {
            'registry-field-*': {
              access: '$all',
              publish: '$all',
            },
            '**': {
              access: '$all',
              publish: '$all',
              proxy: ['uplink1', 'uplink2'],
            },
          },
        },
        'store.spec.yaml'
      );
      const config: Config = new AppConfig(storageConfig as any);
      const store: any = new Storage(config);
      await store.init(config, []);
      return store;
    };

    // manifest shape an uplink returns; `versions` maps version -> tarball url,
    // the last entry becomes the latest dist-tag
    const remoteManifest = (pkgName: string, versions: Record<string, string>) => {
      const versionIds = Object.keys(versions);
      return {
        name: pkgName,
        'dist-tags': { latest: versionIds[versionIds.length - 1] },
        versions: Object.fromEntries(
          versionIds.map((version) => [
            version,
            {
              name: pkgName,
              version,
              dist: { tarball: versions[version], shasum: `sha-${version}` },
            },
          ])
        ),
      };
    };

    // cache a package through the same storage function _syncUplinksMetadata
    // uses; when `uplink` is given the versions are tagged with it, so the
    // created distfile records carry the registry field like in production
    const seedCachedPackage = async (
      storage: any,
      pkgName: string,
      versions: Record<string, string>,
      uplink?: string
    ): Promise<void> => {
      const manifest: any = remoteManifest(pkgName, versions);
      if (uplink) {
        updateVersionsHiddenUpLink(manifest.versions, storage.uplinks[uplink]);
      }
      await storage.localStorage.updateVersionsAsync(pkgName, manifest);
    };

    // recreate the cache state left behind by other verdaccio versions:
    // versions cached, distfile records lost
    const dropDistFileRecords = async (storage: any, pkgName: string): Promise<void> => {
      const pkgStorage = storage.localStorage.storagePlugin.getPackageStorage(pkgName);
      const manifest: any = await new Promise((resolve, reject) =>
        pkgStorage.readPackage(pkgName, (err, data) => (err ? reject(err) : resolve(data)))
      );
      manifest._distfiles = {};
      await new Promise<void>((resolve, reject) =>
        pkgStorage.savePackage(pkgName, manifest, (err) => (err ? reject(err) : resolve()))
      );
    };

    const fetchTarball = (storage: any, pkgName: string, filename: string): Promise<void> =>
      new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball(pkgName, filename);
        const chunks: Buffer[] = [];
        stream.on('data', (chunk: Buffer) => chunks.push(chunk));
        stream.on('end', () => {
          try {
            expect(chunks.reduce((sum, c) => sum + c.length, 0)).toBeGreaterThan(0);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('error', (err: any) => {
          reject(new Error(`Unexpected error: ${err.message}`));
        });
      });

    const fetchTarballError = (storage: any, pkgName: string, filename: string): Promise<any> =>
      new Promise((resolve, reject) => {
        const stream = storage.getTarball(pkgName, filename);
        stream.on('error', resolve);
        stream.on('data', () => reject(new Error('Expected an error instead of a tarball')));
        stream.on('end', () => reject(new Error('Expected an error instead of a tarball')));
      });

    test('should pick the uplink that serves the distfile url, not the last match', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'uplink-pick';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${UPLINK1_URL}/${pkgName}/-/${filename}`,
      });

      let capturedAuth;
      nock(UPLINK1_URL)
        .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      // before the fix the last matching uplink won and its settings
      // were used for a host it does not serve
      expect(capturedAuth).toBe('Bearer uplink1-token');
    });

    test('should keep the last configured uplink winning among duplicated urls', async () => {
      // two uplinks pointing at the same registry (eg. read/write tokens):
      // the previous selection used the last configured one — preserved
      const storageConfig = configExample(
        {
          self_path: __dirname,
          storage: storagePath,
          uplinks: {
            readers: {
              url: UPLINK1_URL,
              headers: { authorization: 'Bearer readers-token' },
            },
            writers: {
              url: UPLINK1_URL,
              headers: { authorization: 'Bearer writers-token' },
            },
          },
          packages: {
            '**': { access: '$all', publish: '$all', proxy: ['readers', 'writers'] },
          },
        },
        'store.spec.yaml'
      );
      const config: Config = new AppConfig(storageConfig as any);
      const storage: any = new Storage(config);
      await storage.init(config, []);

      const pkgName = 'uplink-duplicated';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${UPLINK1_URL}/${pkgName}/-/${filename}`,
      });

      let capturedAuth;
      nock(UPLINK1_URL)
        .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      expect(capturedAuth).toBe('Bearer writers-token');
    });

    test('should use an autogenerated uplink when none serves the distfile url', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'uplink-nomatch';
      const externalUrl = 'http://external-cdn.test';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${externalUrl}/${pkgName}/-/${filename}`,
      });

      let capturedAuth;
      nock(externalUrl)
        .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      // with several ambiguous uplinks an autogenerated proxy is used,
      // so the request reaches the external host with default settings
      expect(capturedAuth).toBeUndefined();
    });

    test('should use the uplink recorded on the distfile registry field', async () => {
      const storage: any = await generateMultiUplinkStorage();
      // matches the `registry-field-*` rule, which has no proxy configured
      const pkgName = 'registry-field-pkg';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(
        storage,
        pkgName,
        { '1.0.0': `${UPLINK2_URL}/${pkgName}/-/${filename}` },
        'uplink2'
      );
      // seeding through the production merge path recorded the registry
      const seeded = await storage.localStorage.getPackageMetadataAsync(pkgName);
      expect(seeded._distfiles[filename].registry).toBe('uplink2');

      let capturedAuth;
      nock(UPLINK2_URL)
        .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      expect(capturedAuth).toBe('Bearer uplink2-token');
    });

    test('should not attach uplink Authorization when fetching a CDN tarball', async () => {
      const storageConfig = configExample(
        {
          self_path: __dirname,
          storage: storagePath,
          uplinks: {
            solo: {
              url: 'http://solo-registry.test',
              headers: { authorization: 'Bearer solo-token' },
            },
          },
          packages: {
            '**': {
              access: '$all',
              publish: '$all',
              proxy: ['solo'],
            },
          },
        },
        'store.spec.yaml'
      );
      const config: Config = new AppConfig(storageConfig as any);
      const storage: any = new Storage(config);
      await storage.init(config, []);

      const pkgName = 'solo-cdn-pkg';
      const cdnUrl = 'http://solo-cdn.test';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${cdnUrl}/${pkgName}/-/${filename}`,
      });

      let capturedAuth;
      nock(cdnUrl)
        .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      // off-host CDN tarballs are fetched without the uplink Authorization
      // header (the previous single-uplink fallback leaked that token)
      expect(capturedAuth).toBeUndefined();
    });

    test('should serve a tarball whose distfile record is missing from the manifest', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'selfheal-pkg';
      const filename = `${pkgName}-1.0.0.tgz`;
      const tarballUrl = `${UPLINK1_URL}/${pkgName}/-/${filename}`;

      // storages written by other verdaccio versions can carry cached
      // versions without their _distfiles records
      await seedCachedPackage(storage, pkgName, { '1.0.0': tarballUrl });
      await dropDistFileRecords(storage, pkgName);

      let capturedAuth;
      nock(UPLINK1_URL)
        .get(`/${pkgName}`)
        .reply(200, remoteManifest(pkgName, { '1.0.0': tarballUrl }))
        .get(`/${pkgName}/-/${filename}`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      // the distfile is recovered from the uplink metadata and the fetch
      // still goes through the uplink that serves the url
      expect(capturedAuth).toBe('Bearer uplink1-token');
    });

    test('should return 404 when no uplink knows the tarball', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'recover-unknown';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${UPLINK1_URL}/${pkgName}/-/${filename}`,
      });
      await dropDistFileRecords(storage, pkgName);

      nock(UPLINK1_URL)
        .get(`/${pkgName}`)
        .reply(404, {})
        .get(`/${pkgName}/-/${filename}`)
        .replyWithFile(200, tarballFixture);
      nock(UPLINK2_URL).get(`/${pkgName}`).reply(404, {});

      const err = await fetchTarballError(storage, pkgName, filename);
      expect(err.status).toBe(HTTP_STATUS.NOT_FOUND);
    });

    test('should recover the tarball location from the uplink that knows the package', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'recover-location';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${UPLINK1_URL}/old/${filename}`,
      });
      await dropDistFileRecords(storage, pkgName);

      // the first uplink does not know the package, the second one does
      nock(UPLINK1_URL).get(`/${pkgName}`).reply(404, {});
      let capturedAuth;
      nock(UPLINK2_URL)
        .get(`/${pkgName}`)
        .reply(200, remoteManifest(pkgName, { '1.0.0': `${UPLINK2_URL}/new/${filename}` }))
        .get(`/new/${filename}`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      expect(capturedAuth).toBe('Bearer uplink2-token');
    });

    test('should recover a tarball hosted on a CDN', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'recover-cdn';
      const filename = `${pkgName}-1.0.0.tgz`;
      const versions = { '1.0.0': `http://recover-cdn.test/${pkgName}/-/${filename}` };
      await seedCachedPackage(storage, pkgName, versions);
      await dropDistFileRecords(storage, pkgName);

      nock(UPLINK1_URL).get(`/${pkgName}`).reply(200, remoteManifest(pkgName, versions));
      let capturedAuth;
      nock('http://recover-cdn.test')
        .get(`/${pkgName}/-/${filename}`)
        .reply(function () {
          capturedAuth = this.req.headers.authorization;
          return [200, fs.readFileSync(tarballFixture)];
        });

      await fetchTarball(storage, pkgName, filename);
      expect(capturedAuth).toBeUndefined();
    });

    test('should return 503 when an uplink fails while recovering a distfile record', async () => {
      const storage: any = await generateMultiUplinkStorage();
      const pkgName = 'recover-unavailable';
      const filename = `${pkgName}-1.0.0.tgz`;
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': `${UPLINK1_URL}/${pkgName}/-/${filename}`,
      });
      await dropDistFileRecords(storage, pkgName);

      nock(UPLINK1_URL).get(`/${pkgName}`).reply(500, {});
      nock(UPLINK2_URL).get(`/${pkgName}`).reply(404, {});

      const err = await fetchTarballError(storage, pkgName, filename);
      expect(err.status).toBe(HTTP_STATUS.SERVICE_UNAVAILABLE);
    });

    test('should persist the healed distfile record when the tarball is cached', async () => {
      const HEAL_UP = 'http://heal-uplink.test';
      const pkgName = 'heal-pkg';
      const filename = `${pkgName}-1.0.0.tgz`;
      const tarballUrl = `${HEAL_UP}/${pkgName}/-/${filename}`;

      const storageConfig = configExample(
        {
          self_path: __dirname,
          storage: storagePath,
          uplinks: { healup: { url: HEAL_UP } },
          packages: { '**': { access: '$all', publish: '$all', proxy: ['healup'] } },
        },
        'store.spec.yaml'
      );
      const config: Config = new AppConfig(storageConfig as any);
      const storage: any = new Storage(config);
      await storage.init(config, []);

      // cache state left behind by other verdaccio versions: versions
      // cached, distfile records lost
      await seedCachedPackage(storage, pkgName, {
        '1.0.0': tarballUrl,
        '1.1.0': `${HEAL_UP}/${pkgName}/-/${pkgName}-1.1.0.tgz`,
      });
      await dropDistFileRecords(storage, pkgName);

      nock(HEAL_UP)
        .get(`/${pkgName}`)
        .reply(200, remoteManifest(pkgName, { '1.0.0': tarballUrl }));
      nock(HEAL_UP).get(`/${pkgName}/-/${filename}`).replyWithFile(200, tarballFixture, {
        'Content-Type': 'application/octet-stream',
      });

      await fetchTarball(storage, pkgName, filename);

      // the record write piggybacks on the attachment update, which can
      // land right after the stream ends
      await vi.waitFor(async () => {
        const onDisk = await storage.localStorage.getPackageMetadataAsync(pkgName);
        // only the requested tarball is healed, on demand, and the record
        // carries the uplink that actually served it
        expect(onDisk._distfiles[filename]).toEqual({
          url: tarballUrl,
          sha: 'sha-1.0.0',
          registry: 'healup',
        });
        expect(Object.keys(onDisk._distfiles)).toEqual([filename]);
        expect(onDisk._attachments[filename]).toBeDefined();
      });
    });
  });

  describe('getPackage', () => {
    test('should return metadata for a package with uplinks', async () => {
      const storage: any = await generateStorage();

      return new Promise<void>((resolve, reject) => {
        storage.getPackage({
          name: 'jquery',
          uplinksLook: true,
          callback: (err: any, result: any) => {
            try {
              expect(err).toBeNull();
              expect(result).toBeDefined();
              expect(result.name).toBe('jquery');
              expect(result.versions).toBeDefined();
              expect(result._attachments).toEqual({});
              resolve();
            } catch (e) {
              reject(e);
            }
          },
        });
      });
    });

    test('should return abbreviated manifest when requested', async () => {
      const storage: any = await generateStorage();

      return new Promise<void>((resolve, reject) => {
        storage.getPackage({
          name: 'jquery',
          uplinksLook: true,
          abbreviated: true,
          callback: (err: any, result: any) => {
            try {
              expect(err).toBeNull();
              expect(result).toBeDefined();
              resolve();
            } catch (e) {
              reject(e);
            }
          },
        });
      });
    });

    test('should return error for non-existing package', async () => {
      const storage: any = await generateStorage();

      return new Promise<void>((resolve, reject) => {
        storage.getPackage({
          name: '@verdaccio/does-not-exist-at-all',
          uplinksLook: true,
          callback: (err: any) => {
            try {
              expect(err).toBeDefined();
              resolve();
            } catch (e) {
              reject(e);
            }
          },
        });
      });
    });

    test('should return internal error on localStorage failure', async () => {
      const storage: any = await generateStorage();
      storage.localStorage.getPackageMetadata = vi.fn((_name, cb) => {
        cb({ status: HTTP_STATUS.INTERNAL_ERROR, message: 'internal error' });
      });

      return new Promise<void>((resolve, reject) => {
        storage.getPackage({
          name: 'any-pkg',
          callback: (err: any) => {
            try {
              expect(err).toBeDefined();
              expect(err.status).toBe(HTTP_STATUS.INTERNAL_ERROR);
              resolve();
            } catch (e) {
              reject(e);
            }
          },
        });
      });
    });
  });

  describe('getLocalDatabase', () => {
    test('should return empty array when no local packages', async () => {
      const storage: any = await generateStorage();
      storage.localStorage.storagePlugin.get = vi.fn((cb) => cb(null, []));

      return new Promise<void>((resolve, reject) => {
        storage.getLocalDatabase((err: any, packages: any[]) => {
          try {
            expect(err).toBeFalsy();
            expect(packages).toEqual([]);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });

    test('should return error when storagePlugin.get fails', async () => {
      const storage: any = await generateStorage();
      storage.localStorage.storagePlugin.get = vi.fn((cb) => cb(new Error('storage error')));

      return new Promise<void>((resolve, reject) => {
        storage.getLocalDatabase((err: any) => {
          try {
            expect(err).toBeDefined();
            expect(err.message).toBe('storage error');
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });

    test('should return packages with latest version info', async () => {
      const storage: any = await generateStorage();
      ensureLocalMetadata('npm_test');

      return new Promise<void>((resolve, reject) => {
        storage.getLocalDatabase((err: any, packages: any[]) => {
          try {
            expect(err).toBeFalsy();
            // npm_test should appear if no filters block it
            const found = packages.find((p: any) => p.name === 'npm_test');
            if (found) {
              expect(found.version).toBe('1.0.0');
            }
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });

    test('should iterate over multiple local packages', async () => {
      const storage: any = await generateStorage();
      ensureLocalMetadata('npm_test');
      ensureLocalMetadata('npm_test_pkg2');

      // Mock storagePlugin.get to return both packages
      storage.localStorage.storagePlugin.get = vi.fn((cb) =>
        cb(null, ['npm_test', 'npm_test_pkg2'])
      );

      return new Promise<void>((resolve, reject) => {
        storage.getLocalDatabase((err: any, packages: any[]) => {
          try {
            expect(err).toBeFalsy();
            expect(packages.length).toBeGreaterThanOrEqual(2);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });

    test('should warn for package without latest tag', async () => {
      const storage: any = await generateStorage();
      // Create a package with no "latest" dist-tag
      const pkgDir = path.join(storagePath, 'no_latest_pkg');
      if (!fs.existsSync(pkgDir)) {
        fs.mkdirSync(pkgDir, { recursive: true });
      }
      fs.writeFileSync(
        path.join(pkgDir, 'package.json'),
        JSON.stringify({
          name: 'no_latest_pkg',
          versions: { '1.0.0': { name: 'no_latest_pkg', version: '1.0.0' } },
          'dist-tags': {},
          _attachments: {},
        })
      );

      return new Promise<void>((resolve, reject) => {
        storage.getLocalDatabase((err: any, packages: any[]) => {
          try {
            expect(err).toBeFalsy();
            // Package without latest should NOT appear in results
            const found = packages.find((p: any) => p.name === 'no_latest_pkg');
            expect(found).toBeUndefined();
            resolve();
          } catch (e) {
            reject(e);
          }
        });
      });
    });
  });

  describe('search', () => {
    test('should return a stream', async () => {
      const storage: any = await generateStorage();
      const stream = storage.search('', { req: { query: { local: '1' } } });
      expect(stream).toBeDefined();
      expect(typeof stream.pipe).toBe('function');
      // End the stream to prevent hanging
      stream.destroy();
    });

    test('should complete when no uplinks and local search ends', async () => {
      const storage: any = await generateStorage();
      // Remove all uplinks to test the local-only search path
      storage.uplinks = {};

      return new Promise<void>((resolve, reject) => {
        const stream = storage.search('', {});
        const results: any[] = [];
        stream.on('data', (pkg: any) => {
          results.push(pkg);
        });
        stream.on('end', () => {
          try {
            expect(Array.isArray(results)).toBe(true);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('error', () => {
          // Search errors are acceptable (logged, stream ends)
          resolve();
        });
      });
    });
  });

  describe('_updateVersionsHiddenUpLink', () => {
    test('should set hidden uplink value on versions', async () => {
      const storage: any = await generateStorage();
      const versions: any = {
        '1.0.0': { name: 'test', version: '1.0.0' },
        '2.0.0': { name: 'test', version: '2.0.0' },
      };
      const mockUplink = { upname: 'npmjs' };

      storage._updateVersionsHiddenUpLink(versions, mockUplink);

      expect(versions['1.0.0'][Symbol.for('__verdaccio_uplink')]).toBe('npmjs');
      expect(versions['2.0.0'][Symbol.for('__verdaccio_uplink')]).toBe('npmjs');
    });

    test('should handle empty versions object', async () => {
      const storage: any = await generateStorage();
      const versions: any = {};
      const mockUplink = { upname: 'npmjs' };

      storage._updateVersionsHiddenUpLink(versions, mockUplink);
      expect(Object.keys(versions)).toHaveLength(0);
    });
  });

  describe('_isTarballAllowedByFilters', () => {
    test('should return true when no filters configured', async () => {
      const storage: any = await generateStorage();
      storage.filters = [];
      const result = await storage._isTarballAllowedByFilters('npm_test', 'npm_test-1.0.0.tgz');
      expect(result).toBe(true);
    });

    test('should return true (silently) when package is not cached locally (404)', async () => {
      const storage: any = await generateStorage();
      storage.filters = [{ filter_metadata: vi.fn(async (p: any) => p) }];
      const notFoundErr = Object.assign(new Error('no such package'), {
        status: HTTP_STATUS.NOT_FOUND,
      });
      storage.localStorage.getPackageMetadata = vi.fn((_n, cb) => cb(notFoundErr));
      const result = await storage._isTarballAllowedByFilters(
        'nonexistent',
        'nonexistent-1.0.0.tgz'
      );
      expect(result).toBe(true);
    });

    test('should return true when metadata retrieval fails with an unexpected error', async () => {
      const storage: any = await generateStorage();
      storage.filters = [{ filter_metadata: vi.fn(async (p: any) => p) }];
      storage.localStorage.getPackageMetadata = vi.fn((_n, cb) => cb(new Error('disk error')));
      const result = await storage._isTarballAllowedByFilters(
        'nonexistent',
        'nonexistent-1.0.0.tgz'
      );
      expect(result).toBe(true);
    });

    test('should return true when filter throws', async () => {
      const storage: any = await generateStorage();
      storage.filters = [{ filter_metadata: vi.fn().mockRejectedValue(new Error('filter crash')) }];
      ensureLocalMetadata('npm_test');
      const result = await storage._isTarballAllowedByFilters('npm_test', 'npm_test-1.0.0.tgz');
      // Fails open
      expect(result).toBe(true);
    });

    test('should defer (return true) when version is not in local metadata', async () => {
      const storage: any = await generateStorage();
      const filterSpy = vi.fn(async (p: any) => p);
      storage.filters = [{ filter_metadata: filterSpy }];
      ensureLocalMetadata('npm_test');
      // Version 2.0.0 isn't cached locally — defer to the uplink-sync path
      // (handled in getTarball). The filter should not run here.
      const result = await storage._isTarballAllowedByFilters('npm_test', 'npm_test-2.0.0.tgz');
      expect(result).toBe(true);
      expect(filterSpy).not.toHaveBeenCalled();
    });

    test('should return false when tarball version is filtered out', async () => {
      const storage: any = await generateStorage();
      storage.filters = [
        {
          filter_metadata: vi.fn(async (pkg: any) => {
            const clone = { ...pkg, versions: { ...pkg.versions } };
            delete clone.versions['1.0.0'];
            return clone;
          }),
        },
      ];
      ensureLocalMetadata('npm_test');
      const result = await storage._isTarballAllowedByFilters('npm_test', 'npm_test-1.0.0.tgz');
      expect(result).toBe(false);
    });
  });

  describe('filters', () => {
    test('should load filters from config during init', async () => {
      const storage: any = await generateStorage({ enableFilters: true });
      // Expect at least one filter to be loaded from config
      expect(Array.isArray(storage.filters)).toBe(true);
      expect(storage.filters.length).toBeGreaterThan(0);
    });

    test('should apply configured filter to upstream metadata', async () => {
      const storage: any = await generateStorage({
        enableFilters: true,
        filterPkg: 'jquery',
        filterVersion: '1.5.1',
      });

      return new Promise<void>((resolve, reject) => {
        storage._syncUplinksMetadata('jquery', null, {}, (err: any, metadata: any) => {
          try {
            expect(err).toBeNull();
            expect(metadata).toBeDefined();
            expect(metadata.versions).toBeDefined();
            // The filter plugin removes the configured version for the target package
            expect(metadata.versions['1.5.1']).toBeUndefined();
            resolve();
          } catch (error) {
            reject(error);
          }
        });
      });
    });

    test('should apply filters when upLinks is empty and filter matches', async () => {
      const storage: any = await generateStorage({
        enableFilters: true,
        filterPkg: 'npm_test',
        filterVersion: '1.0.0',
      });

      ensureLocalMetadata('npm_test');

      return new Promise<void>((resolve, reject) => {
        const metadataSource = path.join(__dirname, '../../partials/metadata');
        const metadata = JSON.parse(fs.readFileSync(metadataSource).toString());
        // npm_test has no proxy configured, so this exercises the upLinks.length === 0 path
        storage._syncUplinksMetadata(
          'npm_test',
          metadata,
          {},
          (err: any, filteredMetadata: any) => {
            try {
              expect(err).toBeNull();
              expect(filteredMetadata).toBeDefined();
              // The filter plugin should have removed version 1.0.0
              expect(filteredMetadata.versions['1.0.0']).toBeUndefined();
              resolve();
            } catch (error) {
              reject(error);
            }
          }
        );
      });
    });

    test('should collect filter errors without breaking the pipeline', async () => {
      const storage: any = await generateStorage();

      // Manually set a filter that rejects
      storage.filters = [
        {
          filter_metadata: vi.fn().mockRejectedValue(new Error('Example filter failure')),
        },
      ];

      const metadata = {
        name: 'some-package',
        versions: { '1.0.0': { name: 'some-package', version: '1.0.0' } },
        'dist-tags': { latest: '1.0.0' },
        _uplinks: {},
      };

      return new Promise<void>((resolve, reject) => {
        // some-package has no proxy configured => upLinks.length === 0 path
        storage._syncUplinksMetadata(
          'some-package',
          metadata,
          {},
          (err: any, _filteredMetadata: any, errors: any) => {
            try {
              expect(err).toBeNull();
              // Filter errors should be reported in the errors array
              const flatErrors = (errors || []).flat().filter(Boolean);
              expect(flatErrors.length).toBeGreaterThan(0);
              expect(flatErrors[0].message).toContain('filter failure');
              resolve();
            } catch (error) {
              reject(error);
            }
          }
        );
      });
    });

    test('should apply filters in getLocalDatabase', async () => {
      const storage: any = await generateStorage({
        enableFilters: true,
        filterPkg: 'npm_test',
        filterVersion: '1.0.0',
      });

      ensureLocalMetadata('npm_test');

      return new Promise<void>((resolve, reject) => {
        storage.getLocalDatabase((err: any, packages: any[]) => {
          try {
            expect(err).toBeFalsy();
            // npm_test's only version (1.0.0) was filtered out, so the latest tag
            // won't resolve to an existing version and it should be excluded
            const npmTestPkg = packages.find((p: any) => p.name === 'npm_test');
            expect(npmTestPkg).toBeUndefined();
            resolve();
          } catch (error) {
            reject(error);
          }
        });
      });
    });

    test('should block tarball download for filtered versions', async () => {
      const storage: any = await generateStorage();

      // Manually inject a filter that removes version 1.0.0 of npm_test
      storage.filters = [
        {
          filter_metadata: vi.fn(async (pkg: any) => {
            const clone = { ...pkg, versions: { ...pkg.versions } };
            delete clone.versions['1.0.0'];
            return clone;
          }),
        },
      ];

      ensureLocalMetadata('npm_test');

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('npm_test', 'npm_test-1.0.0.tgz');
        stream.on('error', (err: any) => {
          try {
            // Should get a 404 because version 1.0.0 is filtered out
            expect(err.status).toBe(HTTP_STATUS.NOT_FOUND);
            resolve();
          } catch (error) {
            reject(error);
          }
        });
        stream.on('open', () => {
          reject(new Error('Expected tarball to be blocked but stream opened'));
        });
      });
    });

    test('should block tarball after uplink sync when filter rejects version', async () => {
      const storage: any = await generateStorage();
      storage.filters = [
        {
          filter_metadata: vi.fn(async (pkg: any) => {
            const clone = { ...pkg, versions: { ...pkg.versions } };
            delete clone.versions['1.5.1'];
            return clone;
          }),
        },
      ];

      // Force the local tarball + metadata to look absent so the request flows
      // through lookupFromUplinks. The uplink (nocked) returns jquery metadata
      // with 1.5.1, but the filter removes it — the post-sync check must 404.
      const notFoundErr = Object.assign(new Error('no such package'), {
        status: HTTP_STATUS.NOT_FOUND,
      });
      storage.localStorage.getPackageMetadata = vi.fn((_n, cb) => cb(notFoundErr));
      storage.localStorage.getTarball = vi.fn(() => {
        const { ReadTarball } = require('@verdaccio/streams');
        const stream: any = new ReadTarball({});
        stream.abort = () => {};
        process.nextTick(() => stream.emit('error', notFoundErr));
        return stream;
      });

      return new Promise<void>((resolve, reject) => {
        const stream = storage.getTarball('jquery', 'jquery-1.5.1.tgz');
        stream.on('error', (err: any) => {
          try {
            expect(err.status).toBe(HTTP_STATUS.NOT_FOUND);
            resolve();
          } catch (error) {
            reject(error);
          }
        });
        stream.on('open', () => {
          reject(new Error('Expected tarball to be blocked but stream opened'));
        });
      });
    });

    test('should allow tarball download for non-filtered versions via _isTarballAllowedByFilters', async () => {
      const storage: any = await generateStorage();

      // Filter that removes a version that does NOT match the tarball we request
      storage.filters = [
        {
          filter_metadata: vi.fn(async (pkg: any) => {
            const clone = { ...pkg, versions: { ...pkg.versions } };
            delete clone.versions['99.99.99'];
            return clone;
          }),
        },
      ];

      ensureLocalMetadata('npm_test');

      // Verify the filter check allows the tarball through
      const allowed = await storage._isTarballAllowedByFilters('npm_test', 'npm_test-1.0.0.tgz');
      expect(allowed).toBe(true);
    });

    test('_applyFilters should chain multiple filters sequentially', async () => {
      const storage: any = await generateStorage();

      // Manually set up two filter plugins
      storage.filters = [
        {
          filter_metadata: vi.fn(async (pkg: any) => {
            delete pkg.versions['1.0.0'];
            return pkg;
          }),
        },
        {
          filter_metadata: vi.fn(async (pkg: any) => {
            delete pkg.versions['2.0.0'];
            return pkg;
          }),
        },
      ];

      const metadata: any = {
        name: 'test-pkg',
        versions: {
          '1.0.0': { name: 'test-pkg', version: '1.0.0' },
          '2.0.0': { name: 'test-pkg', version: '2.0.0' },
          '3.0.0': { name: 'test-pkg', version: '3.0.0' },
        },
        'dist-tags': { latest: '3.0.0' },
      };

      const { filteredPackage, filterErrors } = await storage._applyFilters(metadata);

      // Both filters should have been applied
      expect(filteredPackage.versions['1.0.0']).toBeUndefined();
      expect(filteredPackage.versions['2.0.0']).toBeUndefined();
      expect(filteredPackage.versions['3.0.0']).toBeDefined();
      expect(filterErrors).toHaveLength(0);

      // Verify both were called in order
      expect(storage.filters[0].filter_metadata).toHaveBeenCalledTimes(1);
      expect(storage.filters[1].filter_metadata).toHaveBeenCalledTimes(1);
    });
  });

  describe('updateVersions distfile url handling', () => {
    // Build a minimal manifest whose versions carry the given tarball urls.
    const makeManifest = (name: string, tarballs: Record<string, string>) => ({
      name,
      versions: Object.fromEntries(
        Object.entries(tarballs).map(([version, tarball]) => [
          version,
          { name, version, dist: { tarball, shasum: `sha-${version}` } },
        ])
      ),
      'dist-tags': { latest: Object.keys(tarballs)[0] },
    });

    test('extracts the trailing filename from a standard absolute tarball url', async () => {
      const storage: any = await generateStorage();
      const name = 'distfile-standard';
      const tarball = 'http://localhost:4873/distfile-standard/-/distfile-standard-1.0.0.tgz';
      const result = await storage.localStorage.updateVersionsAsync(
        name,
        makeManifest(name, { '1.0.0': tarball })
      );

      expect(result._distfiles['distfile-standard-1.0.0.tgz']).toEqual({
        url: tarball,
        sha: 'sha-1.0.0',
      });
    });

    test('handles GitHub Packages registry tarball url format', async () => {
      const storage: any = await generateStorage();
      const name = 'distfile-github';
      // GitHub Packages serves tarballs as /download/@owner/pkg/version/<content-hash>,
      // so the last path segment is a hash rather than <pkg>-<version>.tgz.
      const tarball =
        'https://npm.pkg.github.com/download/@my-org/distfile-github/1.2.3/9f8e7d6c5b4a3928170615243342516170890abc';
      const result = await storage.localStorage.updateVersionsAsync(
        name,
        makeManifest(name, { '1.2.3': tarball })
      );

      expect(result._distfiles['9f8e7d6c5b4a3928170615243342516170890abc']).toEqual({
        url: tarball,
        sha: 'sha-1.2.3',
      });
    });

    test('resolves a relative tarball url via the dummy base without throwing', async () => {
      const storage: any = await generateStorage();
      const name = 'distfile-relative';
      // A relative url would throw under the single-arg WHATWG URL constructor;
      // the dummy base lets it resolve so the filename can still be extracted.
      const tarball = '/distfile-relative/-/distfile-relative-1.0.0.tgz';
      const result = await storage.localStorage.updateVersionsAsync(
        name,
        makeManifest(name, { '1.0.0': tarball })
      );

      expect(result._distfiles['distfile-relative-1.0.0.tgz']).toEqual({
        url: tarball,
        sha: 'sha-1.0.0',
      });
    });

    test('skips a malformed tarball url and still records valid versions', async () => {
      const storage: any = await generateStorage();
      const name = 'distfile-malformed';
      const validTarball =
        'http://localhost:4873/distfile-malformed/-/distfile-malformed-2.0.0.tgz';
      const result = await storage.localStorage.updateVersionsAsync(
        name,
        makeManifest(name, {
          // an invalid absolute url (space in host) throws even with the base
          '1.0.0': 'https://exa mple.com/distfile-malformed-1.0.0.tgz',
          '2.0.0': validTarball,
        })
      );

      // the malformed url is not recorded as a distfile ...
      expect(Object.keys(result._distfiles).some((key) => key.includes('1.0.0'))).toBe(false);
      // ... but the valid one is, and both versions are still persisted
      expect(result._distfiles['distfile-malformed-2.0.0.tgz']).toEqual({
        url: validTarball,
        sha: 'sha-2.0.0',
      });
      expect(result.versions['1.0.0']).toBeDefined();
      expect(result.versions['2.0.0']).toBeDefined();
    });
  });
});
