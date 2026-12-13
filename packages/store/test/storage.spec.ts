import MockDate from 'mockdate';
import nock from 'nock';
import * as httpMocks from 'node-mocks-http';
import { pseudoRandomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import type { PassThrough, Writable } from 'node:stream';
import { finished } from 'node:stream/promises';
import { beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

import { Config, getDefaultConfig } from '@verdaccio/config';
import {
  ANONYMOUS_USER,
  API_ERROR,
  API_MESSAGE,
  DIST_TAGS,
  HEADERS,
  HEADER_TYPE,
  HTTP_STATUS,
  errorUtils,
  fileUtils,
} from '@verdaccio/core';
import { setup } from '@verdaccio/logger';
import {
  addNewVersion,
  generateLocalPackageMetadata,
  generatePackageMetadata,
  generateRemotePackageMetadata,
  generateUnPublishPackageMetadata,
  getDeprecatedPackageMetadata,
} from '@verdaccio/test-helper';
import type {
  AbbreviatedManifest,
  Author,
  ConfigYaml,
  Logger,
  Manifest,
  Version,
} from '@verdaccio/types';

import { Storage } from '../src';
import { CACHED_NAMES_TTL_MS } from '../src/storage';
import manifestFooRemoteNpmjs from './fixtures/manifests/foo-npmjs.json';
import { configExample } from './helpers';

function generateRandomStorage() {
  const tempStorage = pseudoRandomBytes(5).toString('hex');
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), '/verdaccio-storage-'));

  return path.join(tempRoot, tempStorage);
}

let logger: Logger;
beforeAll(async () => {
  logger = await setup({ type: 'stdout', format: 'pretty', level: 'trace' });
});

const domain = 'https://registry.npmjs.org';
const fakeHost = 'localhost:4873';
const fooManifest = generatePackageMetadata('foo', '1.0.0');

const getConfig = (file, override: Partial<ConfigYaml> = {}): Config => {
  const config = new Config(
    configExample(
      {
        ...getDefaultConfig(),
        storage: generateRandomStorage(),
        ...override,
      },
      `./fixtures/config/${file}`,
      import.meta.dirname
    )
  );
  return config;
};

const defaultRequestOptions = {
  host: 'localhost',
  protocol: 'http',
  headers: {},
};

test('should not resolve a dist-tag inherited from the manifest prototype', async () => {
  const storage = new Storage(getConfig('updateManifest-1.yaml'), logger);
  const manifest = generatePackageMetadata('foo', '1.0.0');
  manifest[DIST_TAGS] = Object.create({ inherited: '1.0.0' });
  vi.spyOn(storage as any, 'getPackage').mockResolvedValue([manifest, []]);

  await expect(
    storage.getPackageByVersion({
      name: 'foo',
      version: 'inherited',
      uplinksLook: false,
      requestOptions: defaultRequestOptions,
    })
  ).rejects.toMatchObject({ statusCode: 404 });
});

const executeChangeOwners = async (
  storage,
  options: {
    maintainers: Author[];
    username: string;
    name: string;
    _rev: string;
    _id?: string;
  }
) => {
  const { name, _rev, _id, maintainers, username } = options;
  const ownerManifest = {
    _rev,
    _id,
    maintainers,
  };
  return storage.updateManifest(ownerManifest, {
    signal: new AbortController().signal,
    name,
    uplinksLook: true,
    revision: '1',
    requestOptions: { ...defaultRequestOptions, username },
  });
};

// `updatePackage` holds the package lock only while its callback runs.
function installPackageUpdateProbe(
  storage: Storage,
  maintainers?: Author[]
): { savedUnderLock: () => boolean } {
  const plugin = storage.localStorage.getStoragePlugin();
  const originalGet = plugin.getPackageStorage.bind(plugin);
  let insideUpdate = false;
  let savedUnderLock = false;

  plugin.getPackageStorage = (pkgName: string) => {
    const handler = originalGet(pkgName);
    return new Proxy(handler, {
      get(target, prop, receiver) {
        if (prop === 'updatePackage') {
          return (name: string, updateHandler: (manifest: Manifest) => Promise<Manifest>) =>
            target.updatePackage(name, async (manifest) => {
              if (maintainers) {
                manifest.maintainers = maintainers;
              }
              insideUpdate = true;
              try {
                return await updateHandler(manifest);
              } finally {
                insideUpdate = false;
              }
            });
        }
        if (prop === 'savePackage') {
          return (name: string, manifest: Manifest) => {
            savedUnderLock = insideUpdate;
            return target.savePackage(name, manifest);
          };
        }
        const value = Reflect.get(target, prop, receiver);
        return typeof value === 'function' ? value.bind(target) : value;
      },
    });
  };

  return { savedUnderLock: () => savedUnderLock };
}

describe('storage', () => {
  beforeEach(() => {
    nock.cleanAll();
    nock.abortPendingRequests();
    vi.clearAllMocks();
  });

  describe('updateManifest', () => {
    describe('publishing', () => {
      test('create private package', async () => {
        const mockDate = '2018-01-14T11:17:40.712Z';
        MockDate.set(mockDate);
        const pkgName = 'upstream';
        const requestOptions = {
          host: 'localhost',
          protocol: 'http',
          headers: {},
        };
        const config = new Config(
          configExample(
            {
              ...getDefaultConfig(),
              storage: generateRandomStorage(),
            },
            './fixtures/config/updateManifest-1.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions,
        });
        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions,
        })) as Manifest;
        expect(manifest.name).toEqual(pkgName);
        expect(manifest._id).toEqual(pkgName);
        expect(Object.keys(manifest.versions)).toEqual(['1.0.0']);
        expect(manifest.time).toEqual({
          '1.0.0': mockDate,
          created: mockDate,
          modified: mockDate,
        });
        expect(manifest[DIST_TAGS]).toEqual({ latest: '1.0.0' });
        // verdaccio keeps latest version of readme on manifest level but not by version
        expect(manifest.versions['1.0.0'].readme).toEqual('');
        expect(manifest.readme).toEqual('# test');
        expect(manifest._attachments).toEqual({});
        expect(typeof manifest._rev).toBeTruthy();
      });

      test('should not record _attachments when the tarball upload fails mid-stream', async ({
        onTestFinished,
      }) => {
        const pkgName = 'upload-fail';
        const requestOptions = {
          host: 'localhost',
          protocol: 'http',
          headers: {},
        };
        const storagePath = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              ...getDefaultConfig(),
              storage: storagePath,
              publish: { allow_offline: true },
            },
            './fixtures/config/updateManifest-1.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions,
        });
        const manifestPath = path.join(storagePath, pkgName, 'package.json');
        const originalManifest = fs.readFileSync(manifestPath, 'utf8');
        const plugin = storage.localStorage.getStoragePlugin();
        const packageStorage = plugin.getPackageStorage(pkgName)!;
        const getPackageStorage = vi
          .spyOn(plugin, 'getPackageStorage')
          .mockReturnValue(packageStorage);
        const completions: Promise<unknown>[] = [];
        let destination: Writable | undefined;
        const writeTarball = packageStorage.writeTarball.bind(packageStorage);
        const writeTarballSpy = vi
          .spyOn(packageStorage, 'writeTarball')
          .mockImplementation(async (...args) => {
            const stream = await writeTarball(...args);
            destination = stream;
            // Register before piping: an error can reject finished() before close.
            completions.push(
              new Promise<void>((resolve) => stream.once('close', resolve)),
              finished(stream, { cleanup: true }).catch((error) => error)
            );
            return stream;
          });
        const internals = storage as unknown as {
          uploadTarballAsStream: (
            name: string,
            filename: string,
            options: { signal: AbortSignal }
          ) => Promise<PassThrough>;
          updatePackage: (
            name: string,
            update: (manifest: Manifest) => Promise<Manifest>
          ) => Promise<Manifest>;
        };
        const updatePackage = vi.spyOn(internals, 'updatePackage');
        const success = vi.fn();
        const uploadTarballAsStream = internals.uploadTarballAsStream.bind(storage);
        const uploadTarballAsStreamSpy = vi
          .spyOn(internals, 'uploadTarballAsStream')
          .mockImplementation(async (...args) => {
            const stream = await uploadTarballAsStream(...args);
            stream.on('success', success);
            return stream;
          });
        const failingContent = new Readable({
          read() {
            this.push(Buffer.alloc(1024));
            this.destroy(new Error('client aborted the upload'));
          },
        });
        completions.push(finished(failingContent, { cleanup: true }).catch((error) => error));
        async function settleUpload() {
          await Promise.all(completions);
          // A close listener can start an async metadata update after rejection.
          await Promise.allSettled(updatePackage.mock.results.map((result) => result.value));
        }
        onTestFinished(async () => {
          failingContent.destroy();
          destination?.destroy();
          await settleUpload();
          uploadTarballAsStreamSpy.mockRestore();
          updatePackage.mockRestore();
          writeTarballSpy.mockRestore();
          getPackageStorage.mockRestore();
          fs.rmSync(path.dirname(storagePath), { recursive: true, force: true });
        });
        await expect(
          storage.uploadTarball(pkgName, `${pkgName}-1.0.1.tgz`, failingContent, {
            signal: new AbortController().signal,
          })
        ).rejects.toThrow('client aborted the upload');
        await settleUpload();
        expect(writeTarballSpy).toHaveBeenCalledTimes(1);
        expect(destination?.closed).toBe(true);
        expect(updatePackage).not.toHaveBeenCalled();
        expect(success).not.toHaveBeenCalled();
        // Read the raw manifest — the public API strips _attachments.
        const savedManifest = fs.readFileSync(manifestPath, 'utf8');
        expect(savedManifest).toBe(originalManifest);
        const rawManifest = JSON.parse(savedManifest);
        expect(Object.keys(rawManifest._attachments)).toEqual([`${pkgName}-1.0.0.tgz`]);
      });

      // TODO: Review triggerUncaughtException exception on abort
      test.skip('abort creating a private package', async () => {
        const mockDate = '2018-01-14T11:17:40.712Z';
        MockDate.set(mockDate);
        const pkgName = 'upstream';
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/updateManifest-1.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        const ac = new AbortController();
        setTimeout(() => {
          ac.abort();
        }, 10);
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        await expect(
          storage.updateManifest(bodyNewManifest, {
            signal: ac.signal,
            name: pkgName,
            uplinksLook: true,
            revision: '1',
            requestOptions: {
              host: 'localhost',
              protocol: 'http',
              headers: {},
            },
          })
        ).rejects.toThrow('should throw here');
      });

      test('create private package with multiple consecutive versions', async () => {
        const mockDate = '2018-01-14T11:17:40.712Z';
        MockDate.set(mockDate);
        const settings = {
          uplinksLook: true,
          revision: '1',
          requestOptions: {
            host: 'localhost',
            protocol: 'http',
            headers: {},
          },
        };
        const pkgName = 'upstream';
        // const storage = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              storage: await fileUtils.createTempStorageFolder('storage-test'),
            },
            './fixtures/config/updateManifest-1.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        // create a package
        const bodyNewManifest1 = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest1, {
          signal: new AbortController().signal,
          name: pkgName,
          ...settings,
        });
        // publish second version
        const bodyNewManifest2 = generatePackageMetadata(pkgName, '1.0.1');
        await storage.updateManifest(bodyNewManifest2, {
          signal: new AbortController().signal,
          name: pkgName,
          ...settings,
        });
        // retrieve package metadata
        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: {
            host: 'localhost',
            protocol: 'http',
            headers: {},
          },
        })) as Manifest;
        expect(manifest.name).toEqual(pkgName);
        expect(manifest._id).toEqual(pkgName);
        expect(Object.keys(manifest.versions)).toEqual(['1.0.0', '1.0.1']);
        expect(manifest.time).toEqual({
          '1.0.0': mockDate,
          '1.0.1': mockDate,
          created: mockDate,
          modified: mockDate,
        });
        expect(manifest[DIST_TAGS]).toEqual({ latest: '1.0.1' });
        expect(manifest.readme).toEqual('# test');
        expect(manifest._attachments).toEqual({});
        expect(typeof manifest._rev).toBeTruthy();
        // verify the version structure is correct
        const manifestVersion = (await storage.getPackageByOptions({
          name: pkgName,
          version: '1.0.1',
          uplinksLook: true,
          requestOptions: {
            host: 'localhost',
            protocol: 'http',
            headers: {},
          },
        })) as Version;
        expect(manifestVersion.name).toEqual(pkgName);
        expect(manifestVersion.version).toEqual('1.0.1');
        expect(manifestVersion._id).toEqual(`${pkgName}@1.0.1`);
        expect(manifestVersion.description).toEqual('package generated');
        expect(manifestVersion.dist).toEqual({
          fileCount: 4,
          integrity:
            'sha512-6gHiERpiDgtb3hjqpQH5/i7zRmvYi9pmCjQf2ZMy3QEa9wVk9RgdZaPWUt7ZOnWUPFjcr9cmE6dUBf+XoPoH4g==',
          shasum: '2c03764f651a9f016ca0b7620421457b619151b9',
          tarball: 'http://localhost:5555/upstream/-/upstream-1.0.1.tgz',
          unpackedSize: 543,
        });

        expect(manifestVersion.contributors).toEqual([]);
        expect(manifestVersion.main).toEqual('index.js');
        expect(manifestVersion.author).toEqual({ name: 'User NPM', email: 'user@domain.com' });
        expect(manifestVersion.dependencies).toEqual({ verdaccio: '^2.7.2' });
      });

      test('fails if version already exist', async () => {
        const settings = {
          uplinksLook: true,
          revision: '1',
          requestOptions: {
            host: 'localhost',
            protocol: 'http',
            headers: {},
          },
        };
        const pkgName = 'upstream';
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
              publish: { allow_offline: true },
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        const bodyNewManifest1 = generatePackageMetadata(pkgName, '1.0.0');
        const bodyNewManifest2 = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest1, {
          signal: new AbortController().signal,
          name: pkgName,
          ...settings,
        });
        await expect(
          storage.updateManifest(bodyNewManifest2, {
            signal: new AbortController().signal,
            name: pkgName,
            ...settings,
          })
        ).rejects.toThrow(API_ERROR.PACKAGE_EXIST);
      });

      describe('publish.allow_offline', () => {
        const pkgName = 'upstream';
        const settings = {
          uplinksLook: true,
          revision: '1',
          requestOptions: defaultRequestOptions,
        };
        const getStorage = async (publish?: { allow_offline: boolean }) => {
          const config = getConfig('getTarball-getupstream.yaml', publish ? { publish } : {});
          const storage = new Storage(config, logger);
          await storage.init(config);
          return storage;
        };

        test('refuses a version that exists upstream when allow_offline is not set', async () => {
          nock('https://fake.verdaccio.org')
            .get(`/${pkgName}`)
            .reply(200, generateRemotePackageMetadata(pkgName, '1.0.0'));
          const storage = await getStorage();

          await expect(
            storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
              signal: new AbortController().signal,
              name: pkgName,
              ...settings,
            })
          ).rejects.toThrow(API_ERROR.PACKAGE_EXIST);
        });

        test('publishes a package missing upstream when allow_offline is not set', async () => {
          const scope = nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(404);
          const storage = await getStorage();

          await expect(
            storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
              signal: new AbortController().signal,
              name: pkgName,
              ...settings,
            })
          ).resolves.toEqual(API_MESSAGE.PKG_CREATED);
          expect(scope.isDone()).toBe(true);
        });

        test('does not look into the uplinks when allow_offline is true', async () => {
          const scope = nock('https://fake.verdaccio.org')
            .get(`/${pkgName}`)
            .reply(200, generateRemotePackageMetadata(pkgName, '1.0.0'));
          const storage = await getStorage({ allow_offline: true });

          await expect(
            storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
              signal: new AbortController().signal,
              name: pkgName,
              ...settings,
            })
          ).resolves.toEqual(API_MESSAGE.PKG_CREATED);
          expect(scope.isDone()).toBe(false);
        });

        const publish = (storage: Storage, version: string) =>
          storage.updateManifest(generatePackageMetadata(pkgName, version), {
            signal: new AbortController().signal,
            name: pkgName,
            ...settings,
          });
        const mockUpstream = (version: string) =>
          nock('https://fake.verdaccio.org')
            .get(`/${pkgName}`)
            .reply(200, generateRemotePackageMetadata(pkgName, version));

        test('publishes a version the uplink does not have when the package exists upstream', async () => {
          mockUpstream('1.0.0');
          const storage = await getStorage();

          await publish(storage, '2.0.0');
          const manifest = await storage.getPackageLocalMetadata(pkgName);
          expect(Object.keys(manifest.versions).sort()).toEqual(['1.0.0', '2.0.0']);
          expect(manifest[DIST_TAGS].latest).toEqual('2.0.0');
        });

        test('publishes a new version of a local package that also exists upstream', async () => {
          nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(404);
          const storage = await getStorage();
          await publish(storage, '1.1.0');

          mockUpstream('1.0.0');
          await expect(publish(storage, '1.2.0')).resolves.toEqual(API_MESSAGE.PKG_CHANGED);
          const manifest = await storage.getPackageLocalMetadata(pkgName);
          expect(manifest[DIST_TAGS].latest).toEqual('1.2.0');
        });

        test('keeps the local dist-tags and time when the upstream version is refused', async () => {
          nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(404);
          const storage = await getStorage();
          await publish(storage, '1.1.0');

          mockUpstream('1.0.0');
          await expect(publish(storage, '1.0.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.CONFLICT,
          });
          const manifest = await storage.getPackageLocalMetadata(pkgName);
          expect(manifest[DIST_TAGS].latest).toEqual('1.1.0');
          expect(manifest.time).toHaveProperty(['1.1.0']);
        });

        test('asks the uplink again for a package cached within maxage', async () => {
          mockUpstream('1.0.0');
          const storage = await getStorage();
          await publish(storage, '2.0.0');

          const scope = mockUpstream('3.0.0');
          await expect(publish(storage, '3.0.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.CONFLICT,
          });
          expect(scope.isDone()).toBe(true);
        });

        test('refuses the publish of a local package when the uplink times out', async () => {
          nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(404);
          const storage = await getStorage();
          const warn = vi.spyOn((storage as any).logger, 'warn');
          await publish(storage, '1.1.0');

          nock('https://fake.verdaccio.org')
            .get(`/${pkgName}`)
            .times(3)
            .replyWithError({ message: 'timed out', code: 'ETIMEDOUT' });
          await expect(publish(storage, '1.2.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
          });
          expect(warn).toHaveBeenCalledWith(
            expect.objectContaining({ uplink: 'ver', reason: 'timeout' }),
            expect.any(String)
          );
          const manifest = await storage.getPackageLocalMetadata(pkgName);
          expect(Object.keys(manifest.versions)).toEqual(['1.1.0']);
        });

        test('refuses the publish of a new package when the uplink cannot be reached', async () => {
          nock('https://fake.verdaccio.org')
            .get(`/${pkgName}`)
            .times(3)
            .replyWithError({ message: 'connect ECONNREFUSED', code: 'ECONNREFUSED' });
          const storage = await getStorage();
          const warn = vi.spyOn((storage as any).logger, 'warn');

          await expect(publish(storage, '1.0.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
            message: API_ERROR.UPLINK_OFFLINE_PUBLISH,
          });
          expect(warn).toHaveBeenCalledWith(
            expect.objectContaining({
              uplink: 'ver',
              reason: expect.stringContaining('ECONNREFUSED'),
            }),
            expect.any(String)
          );
          await expect(storage.getPackageLocalMetadata(pkgName)).rejects.toThrow();
        });

        test('refuses the publish of a local package when the uplink answers an error', async () => {
          nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(404);
          const storage = await getStorage();
          const warn = vi.spyOn((storage as any).logger, 'warn');
          await publish(storage, '1.1.0');

          nock('https://fake.verdaccio.org').get(`/${pkgName}`).times(3).reply(500);
          await expect(publish(storage, '1.2.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
            message: API_ERROR.UPLINK_OFFLINE_PUBLISH,
          });
          expect(warn).toHaveBeenCalledWith(
            expect.objectContaining({ uplink: 'ver', reason: 'http status 500' }),
            expect.any(String)
          );
          const manifest = await storage.getPackageLocalMetadata(pkgName);
          expect(Object.keys(manifest.versions)).toEqual(['1.1.0']);
        });

        test('publishes with the uplink down when allow_offline is true', async () => {
          const scope = nock('https://fake.verdaccio.org')
            .get(`/${pkgName}`)
            .replyWithError({ message: 'connect ECONNREFUSED', code: 'ECONNREFUSED' });
          const storage = await getStorage({ allow_offline: true });

          await expect(publish(storage, '1.0.0')).resolves.toEqual(API_MESSAGE.PKG_CREATED);
          expect(scope.isDone()).toBe(false);
          nock.cleanAll();
        });

        test('does not publish over a cached upstream version when the stored manifest cannot be read', async () => {
          mockUpstream('1.0.0');
          const storage = await getStorage();
          const read = storage.getPackageLocalMetadata.bind(storage);
          let reads = 0;
          const spy = vi.spyOn(storage, 'getPackageLocalMetadata').mockImplementation((name) => {
            reads += 1;
            // the first read finds no package, the second one is the check after the lookup
            return reads === 2 ? Promise.reject(errorUtils.getInternalError()) : read(name);
          });

          await expect(publish(storage, '1.0.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.INTERNAL_ERROR,
          });
          spy.mockRestore();
          const manifest = await storage.getPackageLocalMetadata(pkgName);
          expect(manifest._attachments).toEqual({});
        });

        test('refuses an upstream version even when a filter hides it', async () => {
          mockUpstream('1.0.0');
          const storage = await getStorage();
          storage.filters = [
            {
              filter_metadata: async (manifest: Manifest) => {
                const versions = { ...manifest.versions };
                delete versions['1.0.0'];
                return { ...manifest, versions };
              },
            } as any,
          ];

          await expect(publish(storage, '1.0.0')).rejects.toMatchObject({
            statusCode: HTTP_STATUS.CONFLICT,
          });
        });
      });

      test.each([
        { readme: undefined, root: undefined, expected: '' },
        { readme: { invalid: true }, root: { invalid: true }, expected: '' },
        { readme: undefined, root: '# root', expected: '# root' },
        { readme: null, root: '# root', expected: '# root' },
        { readme: '', root: '# root', expected: '# root' },
        { readme: [], root: '# root', expected: '# root' },
        { readme: {}, root: '# root', expected: '# root' },
        { readme: '# version', root: '# root', expected: '# version' },
      ])(
        'publishes the correct README for version $readme and root $root',
        async ({ readme, root, expected }) => {
          const config = getConfig('updateManifest-1.yaml');
          const storage = new Storage(config, logger);
          await storage.init(config);
          const name = 'upstream';
          const body = generatePackageMetadata(name, '1.0.0');
          // Clients can omit either README or send a non-string value.
          Object.assign(body, { readme: root });
          Object.assign(body.versions['1.0.0'], { readme });

          const options = { name, uplinksLook: true, requestOptions: defaultRequestOptions };
          await storage.updateManifest(body, {
            ...options,
            signal: new AbortController().signal,
            revision: '1',
          });
          const manifest = (await storage.getPackageByOptions(options)) as Manifest;

          expect(manifest.versions['1.0.0'].readme).toEqual('');
          expect(manifest.readme).toEqual(expected);
        }
      );
    });
    describe('unpublishing', () => {
      test('unpublish a private package', async () => {
        const mockDate = '2018-01-14T11:17:40.712Z';
        MockDate.set(mockDate);
        const pkgName = 'upstream';
        const requestOptions = {
          host: 'localhost',
          protocol: 'http',
          headers: {},
        };
        const config = new Config(
          configExample(
            {
              ...getDefaultConfig(),
              storage: generateRandomStorage(),
            },
            './fixtures/config/unpublishPackage.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        // publish 1.0.0
        await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions,
        });
        // publish 1.0.1
        await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions,
        });
        // publish 2.0.0
        await storage.updateManifest(generatePackageMetadata(pkgName, '2.0.0'), {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions,
        });
        // emulate write=true before unpublish
        const manifestWrite = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions,
        })) as Manifest;
        // unpublish 1.0.0 (only include versions still available)
        const unPublishManifest = {
          ...generateUnPublishPackageMetadata(
            pkgName,
            ['2.0.0', '1.0.1'],
            { latest: '2.0.0' },
            manifestWrite._rev
          ),
        };
        unPublishManifest.time = manifestWrite.time;
        // we send the unpublish request
        await storage.updateManifest(unPublishManifest, {
          allowUnpublish: true,
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions,
        });

        // get the final manifest
        const manifestFinal = (await storage.getPackageByOptions({
          name: pkgName,
          // we don't need to look uplinks for this test
          uplinksLook: false,
          requestOptions,
        })) as Manifest;

        expect(Object.keys(manifestFinal.versions)).toEqual(
          expect.arrayContaining(['1.0.1', '2.0.0'])
        );

        expect(manifestFinal).toHaveProperty('_rev');
      });
    });
    describe('deprecate', () => {
      test.each([['foo'], ['@scope/foo']])('deprecate package %s', async (pkgName) => {
        const mockDate = '2018-01-14T11:17:40.712Z';
        MockDate.set(mockDate);
        const config = getConfig('deprecate.yaml');
        const storage = new Storage(config, logger);
        await storage.init(config);
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions: defaultRequestOptions,
        });
        const manifest1 = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest1.versions['1.0.0'].deprecated).toBeUndefined();

        const deprecatedManifest = getDeprecatedPackageMetadata(
          pkgName,
          '1.0.0',
          {
            ['latest']: '1.0.0',
          },
          'some deprecation message',
          manifest1._rev
        );
        await storage.updateManifest(deprecatedManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions: defaultRequestOptions,
        });
        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest.name).toEqual(pkgName);
        expect(manifest.versions['1.0.0'].deprecated).toEqual('some deprecation message');
        // important revision is updated
        expect(manifest._rev !== deprecatedManifest._rev).toBeTruthy();
      });
      test.each([['foo'], ['@scope/foo']])('undeprecate package %s', async (pkgName) => {
        const mockDate = '2018-01-14T11:17:40.712Z';
        MockDate.set(mockDate);
        const config = getConfig('deprecate.yaml');
        const storage = new Storage(config, logger);
        await storage.init(config);
        // publish new package
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions: defaultRequestOptions,
        });

        // verify not deprecated
        const manifest1 = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest1.versions['1.0.0'].deprecated).toBeUndefined();

        // deprecate version
        const deprecatedManifest = getDeprecatedPackageMetadata(
          pkgName,
          '1.0.0',
          {
            ['latest']: '1.0.0',
          },
          'some deprecation message',
          manifest1._rev
        );
        await storage.updateManifest(deprecatedManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions: defaultRequestOptions,
        });
        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest.name).toEqual(pkgName);
        expect(manifest.versions['1.0.0'].deprecated).toEqual('some deprecation message');
        // important revision is updated
        expect(manifest._rev !== deprecatedManifest._rev).toBeTruthy();

        // un deprecated the previous deprecated
        const undeprecatedManifest = {
          ...manifest,
        };
        undeprecatedManifest.versions['1.0.0'].deprecated = '';
        await storage.updateManifest(undeprecatedManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          revision: '1',
          requestOptions: defaultRequestOptions,
        });

        const manifest3 = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest3.name).toEqual(pkgName);
        expect(manifest3.versions['1.0.0'].deprecated).toBeUndefined();
        // important revision is updated
        expect(manifest3._rev !== deprecatedManifest._rev).toBeTruthy();
      });
    });
    describe('owner', () => {
      test.each([
        ['foo', 'publishWithOwnerDefault.yaml'],
        ['foo', 'publishWithOwnerAndCheck.yaml'],
      ])('new package %s, %s (anonymous)', async (pkgName, configFile) => {
        const config = getConfig(configFile);
        const storage = new Storage(config, logger);
        await storage.init(config);
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        });
        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest?.maintainers).toEqual([{ name: ANONYMOUS_USER, email: '' }]);
      });

      test.each([
        ['foo', 'publishWithOwnerDefault.yaml'],
        ['foo', 'publishWithOwnerAndCheck.yaml'],
      ])('new package %s, %s (logged in)', async (pkgName, configFile) => {
        const config = getConfig(configFile);
        const storage = new Storage(config, logger);
        await storage.init(config);
        const owner = { name: 'fooUser', email: '' };
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        const options = { ...defaultRequestOptions, username: owner.name };
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: true,
          requestOptions: options,
        });
        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        })) as Manifest;
        expect(manifest?.maintainers).toEqual([owner]);
        expect(manifest?.versions['1.0.0'].maintainers).toEqual([owner]);
      });

      test.each([
        ['foo', 'publishWithOwnerDefault.yaml'],
        ['foo', 'publishWithOwnerAndCheck.yaml'],
      ])('add/remove owner %s, %s', async (pkgName, configFile) => {
        const config = getConfig(configFile);
        const storage = new Storage(config, logger);
        await storage.init(config);
        const firstOwner = { name: 'fooUser', email: '' };
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        const options = { ...defaultRequestOptions, username: firstOwner.name };
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: false,
          requestOptions: options,
        });
        const published = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: false,
          requestOptions: options,
        })) as Manifest;

        // add owner
        const secondOwner = { name: 'barUser', email: '' };
        const maintainers = [firstOwner, secondOwner];

        const message = await executeChangeOwners(storage, {
          _rev: published._rev,
          _id: published._id,
          name: pkgName,
          username: firstOwner.name,
          maintainers: maintainers,
        });
        expect(message).toEqual(API_MESSAGE.PKG_CHANGED);

        const manifest = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: false,
          requestOptions: options,
        })) as Manifest;
        expect(manifest?.maintainers).toEqual(maintainers);
        // published version should not be affected
        expect(manifest?.versions['1.0.0'].maintainers).toEqual([firstOwner]);

        // remove owner
        const maintainers2 = [secondOwner];
        const message2 = await executeChangeOwners(storage, {
          _rev: manifest._rev,
          _id: manifest._id,
          name: pkgName,
          username: firstOwner.name,
          maintainers: maintainers2,
        });
        expect(message2).toEqual(API_MESSAGE.PKG_CHANGED);

        const manifest2 = (await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: false,
          requestOptions: options,
        })) as Manifest;
        expect(manifest2?.maintainers).toEqual(maintainers2);
        // published version should not be affected
        expect(manifest2?.versions['1.0.0'].maintainers).toEqual([firstOwner]);
      });

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject changing owners with a stale revision %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const firstOwner = { name: 'fooUser', email: '' };
          const options = { ...defaultRequestOptions, username: firstOwner.name };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const stale = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          const secondOwner = { name: 'barUser', email: '' };
          await executeChangeOwners(storage, {
            _rev: stale._rev,
            _id: stale._id,
            name: pkgName,
            username: firstOwner.name,
            maintainers: [firstOwner, secondOwner],
          });

          // stale body would wipe the second owner added above
          await expect(
            executeChangeOwners(storage, {
              _rev: stale._rev,
              _id: stale._id,
              name: pkgName,
              username: firstOwner.name,
              maintainers: [firstOwner],
            })
          ).rejects.toThrow('revision does not match the latest package revision');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(after.maintainers).toEqual([firstOwner, secondOwner]);
        }
      );

      test.each([
        ['foo', 'publishWithOwnerDefault.yaml'],
        ['foo', 'publishWithOwnerAndCheck.yaml'],
      ])('should fail removing last owner %s, %s', async (pkgName, configFile) => {
        const config = getConfig(configFile);
        const storage = new Storage(config, logger);
        await storage.init(config);
        const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
        const owner = 'fooUser';
        const options = { ...defaultRequestOptions, username: owner };
        await storage.updateManifest(bodyNewManifest, {
          signal: new AbortController().signal,
          name: pkgName,
          uplinksLook: false,
          requestOptions: options,
        });

        // no owners
        await expect(
          executeChangeOwners(storage, {
            _rev: bodyNewManifest._rev,
            _id: bodyNewManifest._id,
            name: pkgName,
            username: owner,
            maintainers: [],
          })
        ).rejects.toThrow();
      });

      test.each([['foo', 'publishWithOwnerDefault.yaml']])(
        'ok to publish as non-owner without check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(bodyNewManifest, {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          // try to publish as user who's not an owner
          const bodyNewManifest2 = generatePackageMetadata(pkgName, '1.0.1');
          const nonOwner = 'barUser';
          const options2 = { ...defaultRequestOptions, username: nonOwner };
          const message2 = await storage.updateManifest(bodyNewManifest2, {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options2,
          });
          expect(message2).toEqual(API_MESSAGE.PKG_CHANGED);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should fail publishing as non-owner with check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(bodyNewManifest, {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          // try to publish as user who's not an owner
          const bodyNewManifest2 = generatePackageMetadata(pkgName, '1.0.1');
          const nonOwner = 'barUser';
          const options2 = { ...defaultRequestOptions, username: nonOwner };
          await expect(
            storage.updateManifest(bodyNewManifest2, {
              signal: new AbortController().signal,
              name: pkgName,
              uplinksLook: false,
              requestOptions: options2,
            })
          ).rejects.toThrow();
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should fail changing owners as non-owner with check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
          const owner = { name: 'fooUser', email: 'fooUser@mail.abappm.com' };
          const options = { ...defaultRequestOptions, username: owner.name };
          await storage.updateManifest(bodyNewManifest, {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          const nonOwner = 'barUser';
          await expect(
            executeChangeOwners(storage, {
              _rev: manifest._rev,
              _id: manifest._id,
              name: pkgName,
              username: nonOwner,
              maintainers: [{ name: nonOwner, email: '' }],
            })
          ).rejects.toThrow();
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'ok to deprecate as owner with check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          await storage.updateManifest(
            getDeprecatedPackageMetadata(
              pkgName,
              '1.0.0',
              { latest: '1.0.0' },
              'some deprecation message',
              manifest._rev
            ),
            {
              signal: new AbortController().signal,
              name: pkgName,
              uplinksLook: false,
              revision: '1',
              requestOptions: options,
            }
          );

          const deprecated = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(deprecated.versions['1.0.0'].deprecated).toEqual('some deprecation message');
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should fail deprecating as non-owner with check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          const nonOwner = 'barUser';
          const hostileManifest = getDeprecatedPackageMetadata(
            pkgName,
            '1.0.0',
            { latest: '1.0.0' },
            'hostile deprecation',
            manifest._rev
          );
          hostileManifest.maintainers = [{ name: nonOwner, email: '' }];
          await expect(
            storage.updateManifest(hostileManifest, {
              signal: new AbortController().signal,
              name: pkgName,
              uplinksLook: false,
              revision: '1',
              requestOptions: { ...defaultRequestOptions, username: nonOwner },
            })
          ).rejects.toThrow('only owners are allowed to change package');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(after.versions['1.0.0'].deprecated).toBeUndefined();
          expect(after.maintainers).toEqual([{ name: owner, email: '' }]);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject a deprecate authorized before the locked manifest changed owners %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          installPackageUpdateProbe(storage, [{ name: 'new-owner', email: '' }]);

          await expect(
            storage.updateManifest(
              getDeprecatedPackageMetadata(
                pkgName,
                '1.0.0',
                { latest: '1.0.0' },
                'hostile deprecation',
                manifest._rev
              ),
              {
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                revision: '1',
                requestOptions: options,
              }
            )
          ).rejects.toThrow('only owners are allowed to change package');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(after.versions['1.0.0'].deprecated).toBeUndefined();
          expect(after.maintainers).toEqual([{ name: owner, email: '' }]);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject an unpublish authorized before the locked manifest changed owners %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          installPackageUpdateProbe(storage, [{ name: 'new-owner', email: '' }]);

          await expect(
            storage.updateManifest(
              generateUnPublishPackageMetadata(
                pkgName,
                ['1.0.0'],
                { latest: '1.0.1' },
                manifest._rev
              ),
              {
                allowUnpublish: true,
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                revision: '1',
                requestOptions: options,
              }
            )
          ).rejects.toThrow('only owners are allowed to change package');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(expect.arrayContaining(['1.0.0', '1.0.1']));
          expect(after.maintainers).toEqual([{ name: owner, email: '' }]);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should persist a deprecate while the package lock is held %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          const probe = installPackageUpdateProbe(storage);

          await storage.updateManifest(
            getDeprecatedPackageMetadata(
              pkgName,
              '1.0.0',
              { latest: '1.0.0' },
              'some deprecation message',
              manifest._rev
            ),
            {
              signal: new AbortController().signal,
              name: pkgName,
              uplinksLook: false,
              revision: '1',
              requestOptions: options,
            }
          );

          expect(probe.savedUnderLock()).toBe(true);
          const deprecated = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(deprecated.versions['1.0.0'].deprecated).toEqual('some deprecation message');
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'ok to unpublish a version as owner with check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          await storage.updateManifest(
            generateUnPublishPackageMetadata(
              pkgName,
              ['1.0.1'],
              { latest: '1.0.1' },
              manifest._rev
            ),
            {
              allowUnpublish: true,
              signal: new AbortController().signal,
              name: pkgName,
              uplinksLook: false,
              revision: '1',
              requestOptions: options,
            }
          );

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(['1.0.1']);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should fail unpublishing a version as non-owner with check %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          const nonOwner = 'barUser';
          await expect(
            storage.updateManifest(
              generateUnPublishPackageMetadata(
                pkgName,
                ['1.0.1'],
                { latest: '1.0.1' },
                manifest._rev
              ),
              {
                allowUnpublish: true,
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                revision: '1',
                requestOptions: { ...defaultRequestOptions, username: nonOwner },
              }
            )
          ).rejects.toThrow('only owners are allowed to change package');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(expect.arrayContaining(['1.0.0', '1.0.1']));
          expect(after.maintainers).toEqual([{ name: owner, email: '' }]);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should keep maintainers after a deprecate body without maintainers %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          // getDeprecatedPackageMetadata builds a body without top-level maintainers,
          // like clients that do not echo the full packument back
          const deprecateBody = getDeprecatedPackageMetadata(
            pkgName,
            '1.0.0',
            { latest: '1.0.0' },
            'some deprecation message',
            manifest._rev
          );
          expect(deprecateBody.maintainers).toBeUndefined();
          await storage.updateManifest(deprecateBody, {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            revision: '1',
            requestOptions: options,
          });

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(after.maintainers).toEqual([{ name: owner, email: '' }]);

          // ownership survived, so the owner check still rejects non-owners
          const nonOwner = 'barUser';
          await expect(
            storage.updateManifest(
              getDeprecatedPackageMetadata(
                pkgName,
                '1.0.0',
                { latest: '1.0.0' },
                'hostile deprecation',
                after._rev
              ),
              {
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                revision: '1',
                requestOptions: { ...defaultRequestOptions, username: nonOwner },
              }
            )
          ).rejects.toThrow('only owners are allowed to change package');
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should keep maintainers after an unpublish body without maintainers %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const manifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;

          const unPublishBody = generateUnPublishPackageMetadata(
            pkgName,
            ['1.0.1'],
            { latest: '1.0.1' },
            manifest._rev
          );
          delete (unPublishBody as { maintainers?: Author[] }).maintainers;
          await storage.updateManifest(unPublishBody, {
            allowUnpublish: true,
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            revision: '1',
            requestOptions: options,
          });

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(['1.0.1']);
          expect(after.maintainers).toEqual([{ name: owner, email: '' }]);
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject a deprecate with a stale revision %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          const staleManifest = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          // package changes after the client fetched its copy
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          // the stale body only contains 1.0.0; applying it would drop 1.0.1
          await expect(
            storage.updateManifest(
              getDeprecatedPackageMetadata(
                pkgName,
                '1.0.0',
                { latest: '1.0.0' },
                'some deprecation message',
                staleManifest._rev
              ),
              {
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                allowUnpublish: true,
                revision: '1',
                requestOptions: options,
              }
            )
          ).rejects.toThrow('revision does not match the latest package revision');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(expect.arrayContaining(['1.0.0', '1.0.1']));
          expect(after.versions['1.0.0'].deprecated).toBeUndefined();
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject a version unpublish with a stale revision %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          await expect(
            storage.updateManifest(
              generateUnPublishPackageMetadata(
                pkgName,
                ['1.0.1'],
                { latest: '1.0.1' },
                'some-stale-rev'
              ),
              {
                allowUnpublish: true,
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                revision: '1',
                requestOptions: options,
              }
            )
          ).rejects.toThrow('revision does not match the latest package revision');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(expect.arrayContaining(['1.0.0', '1.0.1']));
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject a deprecate with a missing revision %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          const deprecateBody = getDeprecatedPackageMetadata(
            pkgName,
            '1.0.0',
            { latest: '1.0.0' },
            'some deprecation message',
            ''
          );
          delete (deprecateBody as { _rev?: string })._rev;

          await expect(
            storage.updateManifest(deprecateBody, {
              signal: new AbortController().signal,
              name: pkgName,
              uplinksLook: false,
              allowUnpublish: true,
              revision: '1',
              requestOptions: options,
            })
          ).rejects.toThrow('revision is missing or empty');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(expect.arrayContaining(['1.0.0', '1.0.1']));
          expect(after.versions['1.0.0'].deprecated).toBeUndefined();
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should reject a deprecate with an empty revision %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          await expect(
            storage.updateManifest(
              getDeprecatedPackageMetadata(
                pkgName,
                '1.0.0',
                { latest: '1.0.0' },
                'some deprecation message',
                ''
              ),
              {
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                allowUnpublish: true,
                revision: '1',
                requestOptions: options,
              }
            )
          ).rejects.toThrow('revision is missing or empty');

          const after = (await storage.getPackageByOptions({
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          })) as Manifest;
          expect(Object.keys(after.versions)).toEqual(expect.arrayContaining(['1.0.0', '1.0.1']));
          expect(after.versions['1.0.0'].deprecated).toBeUndefined();
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should enforce owner check on dist-tag changes %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.1'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          const nonOwner = 'barUser';
          await expect(
            storage.mergeTagsNext(
              pkgName,
              { latest: '1.0.0' },
              { ...defaultRequestOptions, username: nonOwner }
            )
          ).rejects.toThrow('only owners are allowed to change package');

          const merged = await storage.mergeTagsNext(
            pkgName,
            { beta: '1.0.0' },
            { ...defaultRequestOptions, username: owner }
          );
          expect(merged[DIST_TAGS].beta).toEqual('1.0.0');
        }
      );

      test.each([['foo', 'publishWithOwnerAndCheck.yaml']])(
        'should enforce owner check on write access request (?write=true) %s, %s',
        async (pkgName, configFile) => {
          const config = getConfig(configFile);
          const storage = new Storage(config, logger);
          await storage.init(config);
          const owner = 'fooUser';
          const options = { ...defaultRequestOptions, username: owner };
          await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
            signal: new AbortController().signal,
            name: pkgName,
            uplinksLook: false,
            requestOptions: options,
          });

          await expect(
            storage.getPackageManifest({
              name: pkgName,
              uplinksLook: false,
              requestOptions: {
                ...defaultRequestOptions,
                username: 'barUser',
                byPassCache: true,
              },
            })
          ).rejects.toThrow('only owners are allowed to change package');

          const manifest = (await storage.getPackageManifest({
            name: pkgName,
            uplinksLook: false,
            requestOptions: { ...options, byPassCache: true },
          })) as Manifest;
          expect(manifest.name).toEqual(pkgName);
        }
      );

      test('should record upstream maintainers on proxied packages and enforce the owner check', async () => {
        const pkgName = 'upstream';
        const upstreamManifest = generateRemotePackageMetadata(
          pkgName,
          '1.0.0',
          'https://fake.verdaccio.org'
        ) as Manifest;
        upstreamManifest.maintainers = [{ name: 'upstreamOwner', email: '' }];
        nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(201, upstreamManifest);
        const config = getConfig('proxyWithOwnerCheck.yaml');
        const storage = new Storage(config, logger);
        await storage.init(config);

        // fetching through the proxy creates the local cache copy
        await storage.getPackageByOptions({
          name: pkgName,
          uplinksLook: true,
          requestOptions: defaultRequestOptions,
        });

        const cached = await storage.getPackageLocalMetadata(pkgName);
        expect(cached.maintainers).toEqual([{ name: '$uplink:ver:upstreamOwner', email: '' }]);

        // neither a stranger nor a local account reusing the upstream username
        // (or the stored origin-scoped identity) is an owner of the cached copy
        for (const username of ['randomUser', 'upstreamOwner', '$uplink:ver:upstreamOwner']) {
          await expect(
            storage.updateManifest(
              getDeprecatedPackageMetadata(
                pkgName,
                '1.0.0',
                { latest: '1.0.0' },
                'hostile deprecation',
                cached._rev
              ),
              {
                signal: new AbortController().signal,
                name: pkgName,
                uplinksLook: false,
                revision: '1',
                requestOptions: { ...defaultRequestOptions, username },
              }
            )
          ).rejects.toThrow('only owners are allowed to change package');
        }
      });
    });
  });

  describe('getTarball', () => {
    test('should get a package from local storage', () => {
      return new Promise((done) => {
        const pkgName = 'foo';
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
            publish: { allow_offline: true },
          })
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const ac = new AbortController();
          const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
          storage
            .updateManifest(bodyNewManifest, {
              signal: ac.signal,
              name: pkgName,
              uplinksLook: false,
              requestOptions: defaultRequestOptions,
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('data', (dat) => {
                    expect(dat).toBeDefined();
                    expect(dat.length).toEqual(512);
                  });
                  stream.on('end', () => {
                    done(true);
                  });
                  stream.on('error', () => {
                    done('this should not happen');
                  });
                });
            });
        });
      });
    });

    test('should not found a package anywhere', () => {
      nock('https://registry.npmjs.org').get('/some-tarball').reply(404);
      return new Promise((done) => {
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const abort = new AbortController();
          storage
            .getTarball('some-tarball', 'some-tarball-1.0.0.tgz', {
              signal: abort.signal,
            })
            .then((stream) => {
              stream.on('error', (err) => {
                expect(err).toEqual(errorUtils.getNotFound(API_ERROR.NO_PACKAGE));
                done(true);
              });
            });
        });
      });
    });

    test('returns 503 when uplink sync fails and the tarball is not cached locally', async () => {
      const pkgName = 'offline-tarball';
      const filename = `${pkgName}-2.0.0.tgz`;
      const storageDir = generateRandomStorage();
      nock('https://fake.verdaccio.org').get(`/${pkgName}`).times(3).replyWithError({
        message: 'connect ECONNREFUSED',
        code: 'ECONNREFUSED',
      });
      const config = new Config(
        configExample(
          {
            storage: storageDir,
            // the stale packument below is published without asking the uplink
            publish: { allow_offline: true },
          },
          './fixtures/config/getTarball-getupstream.yaml',
          import.meta.dirname
        )
      );
      const storage = new Storage(config, logger);
      await storage.init(config);
      // stale local packument without the requested version / distfile
      await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
        signal: new AbortController().signal,
        name: pkgName,
        uplinksLook: false,
        requestOptions: defaultRequestOptions,
      });
      const stream = await storage.getTarball(pkgName, filename, {
        signal: new AbortController().signal,
      });
      await expect(
        new Promise((_, reject) => {
          stream.on('error', reject);
          stream.on('data', () => reject(new Error('unexpected data')));
          stream.on('end', () => reject(new Error('unexpected end')));
        })
      ).rejects.toMatchObject({
        statusCode: HTTP_STATUS.SERVICE_UNAVAILABLE,
        message: API_ERROR.UPLINK_OFFLINE,
      });
    });

    test('keeps 404 when the uplink is reachable and the tarball is absent', async () => {
      const pkgName = 'missing-remote-tarball';
      const filename = `${pkgName}-9.9.9.tgz`;
      nock('https://fake.verdaccio.org')
        .get(`/${pkgName}`)
        .reply(200, generateRemotePackageMetadata(pkgName, '1.0.0'));
      const config = new Config(
        configExample(
          {
            storage: generateRandomStorage(),
          },
          './fixtures/config/getTarball-getupstream.yaml',
          import.meta.dirname
        )
      );
      const storage = new Storage(config, logger);
      await storage.init(config);
      const stream = await storage.getTarball(pkgName, filename, {
        signal: new AbortController().signal,
      });
      await expect(
        new Promise((_, reject) => {
          stream.on('error', reject);
          stream.on('data', () => reject(new Error('unexpected data')));
          stream.on('end', () => reject(new Error('unexpected end')));
        })
      ).rejects.toMatchObject({
        statusCode: HTTP_STATUS.NOT_FOUND,
        message: API_ERROR.NO_SUCH_FILE,
      });
    });

    test('should not fetch an off-uplink dist.tarball of a locally published package (SSRF)', async () => {
      const pkgName = 'ssrf-local-pkg';
      const filename = `${pkgName}-1.0.0.tgz`;
      const storageDir = generateRandomStorage();
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: storageDir,
          publish: { allow_offline: true },
        })
      );
      const storage = new Storage(config, logger);
      await storage.init(config);
      await storage.updateManifest(generatePackageMetadata(pkgName, '1.0.0'), {
        signal: new AbortController().signal,
        name: pkgName,
        uplinksLook: false,
        requestOptions: defaultRequestOptions,
      });

      // reproduce the client-controlled off-uplink state: a dist.tarball on a
      // host no uplink serves, no `_distfiles` record, and the local tarball
      // removed so the request falls through to the upstream path
      const pkgDir = path.join(storageDir, pkgName);
      const tarballPath = path.join(pkgDir, filename);
      if (fs.existsSync(tarballPath)) {
        fs.unlinkSync(tarballPath);
      }
      const metadataPath = path.join(pkgDir, 'package.json');
      const metadata = JSON.parse(fs.readFileSync(metadataPath).toString());
      metadata._distfiles = {};
      metadata.versions['1.0.0'].dist.tarball = `http://internal-ssrf.test/SECRET/${filename}`;
      fs.writeFileSync(metadataPath, JSON.stringify(metadata));

      const leak = nock('http://internal-ssrf.test')
        .get(`/SECRET/${filename}`)
        .reply(200, 'should-not-be-fetched');

      const stream = await storage.getTarball(pkgName, filename, {
        signal: new AbortController().signal,
      });

      await new Promise<void>((resolve, reject) => {
        stream.on('error', (err: any) => {
          try {
            expect(err).toBeDefined();
            expect(String(err.message)).toContain('no such file');
            expect(leak.isDone()).toBe(false);
            resolve();
          } catch (e) {
            reject(e);
          }
        });
        stream.on('data', () =>
          reject(new Error('expected a 404, not a fetch of the off-uplink URL'))
        );
        stream.on('end', () =>
          reject(new Error('expected a 404, not a fetch of the off-uplink URL'))
        );
      });
    });

    test('should create a package if tarball is requested and does not exist locally', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamManifest = generateRemotePackageMetadata(
          pkgName,
          '1.0.0',
          'https://fake.verdaccio.org'
        );
        nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(201, upstreamManifest);
        nock('https://fake.verdaccio.org')
          .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
          // types does not match here with documentation
          // @ts-expect-error
          .replyWithFile(201, path.join(import.meta.dirname, 'fixtures/tarball.tgz'), {
            [HEADER_TYPE.CONTENT_LENGTH]: 277,
          });
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const abort = new AbortController();
          storage
            .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
              signal: abort.signal,
            })
            .then((stream) => {
              stream.on('data', (dat) => {
                expect(dat).toBeDefined();
              });
              stream.on('end', () => {
                done(true);
              });
              stream.on('error', () => {
                done('this should not happen');
              });
            });
        });
      });
    });

    test('should serve fetch tarball from upstream without dist info local', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamManifest = addNewVersion(
          generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest,
          '1.0.1'
        );
        nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(201, upstreamManifest);
        nock('http://localhost:5555')
          .get(`/${pkgName}/-/${pkgName}-1.0.1.tgz`)
          // types does not match here with documentation
          // @ts-expect-error
          .replyWithFile(201, path.join(import.meta.dirname, 'fixtures/tarball.tgz'), {
            [HEADER_TYPE.CONTENT_LENGTH]: 277,
          });
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
              publish: { allow_offline: true },
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const ac = new AbortController();
          const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
          storage
            .updateManifest(bodyNewManifest, {
              signal: ac.signal,
              name: pkgName,
              uplinksLook: true,
              revision: '1',
              requestOptions: {
                host: 'localhost',
                protocol: 'http',
                headers: {},
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.1.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('data', (dat) => {
                    expect(dat).toBeDefined();
                  });
                  stream.on('end', () => {
                    done(true);
                  });
                  stream.on('error', () => {
                    done('this should not happen');
                  });
                });
            });
        });
      });
    });

    test('should serve fetch tarball from upstream without with info local', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamManifest = addNewVersion(
          addNewVersion(generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest, '1.0.1'),
          '1.0.2'
        );
        nock('https://fake.verdaccio.org')
          .get(`/${pkgName}`)
          .times(10)
          .reply(201, upstreamManifest);
        nock('http://localhost:5555')
          .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
          // types does not match here with documentation
          // @ts-expect-error
          .replyWithFile(201, path.join(import.meta.dirname, 'fixtures/tarball.tgz'), {
            [HEADER_TYPE.CONTENT_LENGTH]: 277,
          });
        const storagePath = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              storage: storagePath,
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const req = httpMocks.createRequest({
            method: 'GET',
            connection: { remoteAddress: fakeHost },
            headers: {
              host: fakeHost,
              [HEADERS.FORWARDED_PROTO]: 'http',
            },
            url: '/',
          });
          return storage
            .getPackageByOptions({
              name: pkgName,
              uplinksLook: true,
              requestOptions: {
                headers: req.headers as any,
                protocol: req.protocol,
                host: req.get('host') as string,
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('data', (dat) => {
                    expect(dat).toBeDefined();
                  });
                  stream.on('end', () => {
                    done(true);
                  });
                  stream.once('error', () => {
                    done('this should not happen');
                  });
                });
            });
        });
      });
    });

    test('should serve local cache', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
              publish: { allow_offline: true },
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const ac = new AbortController();
          const bodyNewManifest = generatePackageMetadata(pkgName, '1.0.0');
          storage
            .updateManifest(bodyNewManifest, {
              signal: ac.signal,
              name: pkgName,
              uplinksLook: true,
              revision: '1',
              requestOptions: {
                host: 'localhost',
                protocol: 'http',
                headers: {},
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('data', (dat) => {
                    expect(dat).toBeDefined();
                  });
                  stream.on('end', () => {
                    done(true);
                  });
                  stream.on('error', () => {
                    done('this should not happen');
                  });
                });
            });
        });
      });
    });

    test('should throw 404 not_found when tarball does not exist upstream', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamManifest = addNewVersion(
          addNewVersion(generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest, '1.0.1'),
          '1.0.2'
        );
        nock('https://fake.verdaccio.org')
          .get(`/${pkgName}`)
          .times(10)
          .reply(201, upstreamManifest);
        nock('http://localhost:5555').get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`).reply(404);
        const storagePath = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              storage: storagePath,
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const req = httpMocks.createRequest({
            method: 'GET',
            connection: { remoteAddress: fakeHost },
            headers: {
              host: fakeHost,
              [HEADERS.FORWARDED_PROTO]: 'http',
            },
            url: '/',
          });
          return storage
            .getPackageByOptions({
              name: pkgName,
              uplinksLook: true,
              requestOptions: {
                headers: req.headers as any,
                protocol: req.protocol,
                host: req.get('host') as string,
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('error', (err) => {
                    expect(err).toEqual(errorUtils.getNotFound(API_ERROR.NOT_FILE_UPLINK));
                    done(true);
                  });
                });
            });
        });
      });
    });

    test('should throw 401 unauthorized when upstream returns unauthorized', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamManifest = addNewVersion(
          addNewVersion(generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest, '1.0.1'),
          '1.0.2'
        );
        nock('https://fake.verdaccio.org')
          .get(`/${pkgName}`)
          .times(10)
          .reply(201, upstreamManifest);
        nock('http://localhost:5555').get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`).reply(401);
        const storagePath = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              storage: storagePath,
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const req = httpMocks.createRequest({
            method: 'GET',
            connection: { remoteAddress: fakeHost },
            headers: {
              host: fakeHost,
              [HEADERS.FORWARDED_PROTO]: 'http',
            },
            url: '/',
          });
          return storage
            .getPackageByOptions({
              name: pkgName,
              uplinksLook: true,
              requestOptions: {
                headers: req.headers as any,
                protocol: req.protocol,
                host: req.get('host') as string,
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('error', (err) => {
                    expect(err).toEqual(errorUtils.getUnauthorized(API_ERROR.UNAUTHORIZED_ACCESS));
                    done(true);
                  });
                });
            });
        });
      });
    });

    test('should throw 403 forbidden with upstream error message', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamMessage = 'access denied by company policy';
        const upstreamManifest = addNewVersion(
          addNewVersion(generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest, '1.0.1'),
          '1.0.2'
        );
        nock('https://fake.verdaccio.org')
          .get(`/${pkgName}`)
          .times(10)
          .reply(201, upstreamManifest);
        nock('http://localhost:5555')
          .get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`)
          .reply(403, { detail: upstreamMessage });
        const storagePath = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              storage: storagePath,
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const req = httpMocks.createRequest({
            method: 'GET',
            connection: { remoteAddress: fakeHost },
            headers: {
              host: fakeHost,
              [HEADERS.FORWARDED_PROTO]: 'http',
            },
            url: '/',
          });
          return storage
            .getPackageByOptions({
              name: pkgName,
              uplinksLook: true,
              requestOptions: {
                headers: req.headers as any,
                protocol: req.protocol,
                host: req.get('host') as string,
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('error', (err) => {
                    expect(err).toEqual(errorUtils.getForbidden(upstreamMessage));
                    done(true);
                  });
                });
            });
        });
      });
    });

    test('should throw 403 forbidden when uncached tarball is forbidden upstream', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamMessage = 'blocked before local distfiles are cached';
        const upstreamManifest = addNewVersion(
          generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest,
          '1.0.1'
        );
        nock('https://fake.verdaccio.org').get(`/${pkgName}`).reply(201, upstreamManifest);
        nock('http://localhost:5555')
          .get(`/${pkgName}/-/${pkgName}-1.0.1.tgz`)
          .reply(403, { detail: upstreamMessage });
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const abort = new AbortController();
          storage
            .getTarball(pkgName, `${pkgName}-1.0.1.tgz`, {
              signal: abort.signal,
            })
            .then((stream) => {
              stream.on('error', (err) => {
                expect(err).toEqual(errorUtils.getForbidden(upstreamMessage));
                done(true);
              });
            });
        });
      });
    });

    test('should throw 500 internal error for other uplink status codes like 409', () => {
      return new Promise((done) => {
        const pkgName = 'upstream';
        const upstreamManifest = addNewVersion(
          addNewVersion(generateRemotePackageMetadata(pkgName, '1.0.0') as Manifest, '1.0.1'),
          '1.0.2'
        );
        nock('https://fake.verdaccio.org')
          .get(`/${pkgName}`)
          .times(10)
          .reply(201, upstreamManifest);
        nock('http://localhost:5555').get(`/${pkgName}/-/${pkgName}-1.0.0.tgz`).reply(409);
        const storagePath = generateRandomStorage();
        const config = new Config(
          configExample(
            {
              storage: storagePath,
            },
            './fixtures/config/getTarball-getupstream.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        storage.init(config).then(() => {
          const req = httpMocks.createRequest({
            method: 'GET',
            connection: { remoteAddress: fakeHost },
            headers: {
              host: fakeHost,
              [HEADERS.FORWARDED_PROTO]: 'http',
            },
            url: '/',
          });
          return storage
            .getPackageByOptions({
              name: pkgName,
              uplinksLook: true,
              requestOptions: {
                headers: req.headers as any,
                protocol: req.protocol,
                host: req.get('host') as string,
              },
            })
            .then(() => {
              const abort = new AbortController();
              storage
                .getTarball(pkgName, `${pkgName}-1.0.0.tgz`, {
                  signal: abort.signal,
                })
                .then((stream) => {
                  stream.on('error', (err) => {
                    expect(err).toEqual(errorUtils.getInternalError('bad uplink status code: 409'));
                    done(true);
                  });
                });
            });
        });
      });
    });
  });

  describe('syncUplinksMetadata()', () => {
    describe('error handling', () => {
      test('should handle double failure on uplinks with timeout', async () => {
        const fooManifest = generatePackageMetadata('timeout', '8.0.0');
        nock('https://registry.timeout.com')
          .get(`/${fooManifest.name}`)
          .delayConnection(8000)
          .reply(201, manifestFooRemoteNpmjs);

        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncDoubleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );

        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.syncUplinksMetadata(fooManifest.name, null, {
            retry: { limit: 3 },
            timeout: {
              request: 1000,
            },
          })
        ).rejects.toThrow(API_ERROR.UPLINK_OFFLINE);
      }, 18000);

      test('should handle one proxy fails', async () => {
        const fooManifest = generatePackageMetadata('foo', '8.0.0');
        nock('https://fake.verdaccio.org').get('/foo').replyWithError('service in holidays');
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncSingleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.syncUplinksMetadata(fooManifest.name, null, {
            retry: { limit: 0 },
          })
        ).rejects.toThrow(API_ERROR.UPLINK_OFFLINE);
      });

      test('should handle one proxy reply 304', async () => {
        const fooManifest = generatePackageMetadata('foo-no-data', '8.0.0');
        fooManifest._uplinks.ver = { etag: 'rev_3333', fetched: 1 };
        nock('https://fake.verdaccio.org')
          .get('/foo-no-data')
          .matchHeader('if-none-match', 'rev_3333')
          .reply(304);
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncSingleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        const [manifest] = await storage.syncUplinksMetadata(fooManifest.name, fooManifest, {
          retry: { limit: 0 },
        });
        expect(manifest).not.toBeNull();
        const m = manifest as Manifest;
        expect(m._uplinks.ver.fetched).toBeGreaterThan(1);
        const cachedManifest = await storage.getPackageLocalMetadata(fooManifest.name);
        expect(cachedManifest._uplinks.ver).toEqual(m._uplinks.ver);
      });

      test('should try the next proxy after a 304 response', async () => {
        const localManifest = generatePackageMetadata('foo-multiple', '8.0.0');
        localManifest._uplinks.ver = { etag: 'rev_3333', fetched: 1 };

        nock('https://fake.verdaccio.org')
          .get('/foo-multiple')
          .matchHeader('if-none-match', 'rev_3333')
          .reply(304);
        nock('https://registry.npmjs.org')
          .get('/foo-multiple')
          .reply(200, generateRemotePackageMetadata('foo-multiple', '9.0.0'));

        const config = new Config(
          configExample(
            { storage: generateRandomStorage() },
            './fixtures/config/syncMultipleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);

        const [manifest] = await storage.syncUplinksMetadata('foo-multiple', localManifest, {
          retry: { limit: 0 },
        });

        expect((manifest as Manifest).versions['9.0.0']).toBeDefined();
        expect((manifest as Manifest)._uplinks.ver.fetched).toBeGreaterThan(1);
      });
    });

    describe('success scenarios', () => {
      test('should handle one proxy success', async () => {
        const fooManifest = generateLocalPackageMetadata('foo', '8.0.0');
        nock('https://fake.verdaccio.org').get('/foo').reply(201, manifestFooRemoteNpmjs);
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncSingleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);

        const [response] = await storage.syncUplinksMetadata(fooManifest.name, fooManifest);
        expect(response).not.toBeNull();
        expect((response as Manifest).name).toEqual(fooManifest.name);
        expect(Object.keys((response as Manifest).versions)).toEqual([
          '8.0.0',
          '1.0.0',
          '0.0.3',
          '0.0.4',
          '0.0.5',
          '0.0.6',
          '0.0.7',
        ]);
        expect(Object.keys((response as Manifest).time)).toEqual([
          'modified',
          'created',
          '8.0.0',
          '1.0.0',
          '0.0.3',
          '0.0.4',
          '0.0.5',
          '0.0.6',
          '0.0.7',
        ]);
        expect((response as Manifest)[DIST_TAGS].latest).toEqual('8.0.0');
        expect((response as Manifest).time['8.0.0']).toBeDefined();
      });

      test('should handle one proxy success with no local cache manifest', async () => {
        nock('https://fake.verdaccio.org').get('/foo').reply(201, manifestFooRemoteNpmjs);
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncSingleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);

        const [response] = await storage.syncUplinksMetadata(fooManifest.name, null);
        // the latest from the remote manifest
        expect(response).not.toBeNull();
        expect((response as Manifest).name).toEqual(fooManifest.name);
        expect((response as Manifest)[DIST_TAGS].latest).toEqual('0.0.7');
      });

      test('should handle no proxy found with local cache manifest', async () => {
        const fooManifest = generatePackageMetadata('foo', '8.0.0');
        nock('https://fake.verdaccio.org').get('/foo').reply(201, manifestFooRemoteNpmjs);
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncNoUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);

        const [response] = await storage.syncUplinksMetadata(fooManifest.name, fooManifest);
        expect(response).not.toBeNull();
        expect((response as Manifest).name).toEqual(fooManifest.name);
        expect((response as Manifest)[DIST_TAGS].latest).toEqual('8.0.0');
      });
      test.todo('should handle double proxy with last one success');
    });

    describe('options', () => {
      test('should handle disable uplinks via options.uplinksLook=false with cache', async () => {
        const fooManifest = generatePackageMetadata('foo', '8.0.0');
        nock('https://fake.verdaccio.org').get('/foo').reply(201, manifestFooRemoteNpmjs);
        const config = new Config(
          configExample(
            {
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncSingleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);

        const [response] = await storage.syncUplinksMetadata(fooManifest.name, fooManifest, {
          uplinksLook: false,
        });

        expect((response as Manifest).name).toEqual(fooManifest.name);
        expect((response as Manifest)[DIST_TAGS].latest).toEqual('8.0.0');
      });

      test('should handle disable uplinks via options.uplinksLook=false without cache', async () => {
        const fooRemoteManifest = generateRemotePackageMetadata(
          'foo',
          '9.0.0',
          'https://fake.verdaccio.org',
          ['9.0.0', '9.0.1', '9.0.2', '9.0.3']
        );
        nock('https://fake.verdaccio.org').get('/foo').reply(201, fooRemoteManifest);
        const config = new Config(
          configExample(
            {
              ...getDefaultConfig(),
              storage: generateRandomStorage(),
            },
            './fixtures/config/syncSingleUplinksMetadata.yaml',
            import.meta.dirname
          )
        );
        const storage = new Storage(config, logger);
        await storage.init(config);

        const [response] = await storage.syncUplinksMetadata('foo', null, {
          uplinksLook: true,
        });

        expect((response as Manifest).name).toEqual('foo');
        expect((response as Manifest)[DIST_TAGS].latest).toEqual('9.0.0');
      });
    });
  });

  describe('cached packages', () => {
    const searchItem = (name: string, verdaccioPrivate = false) => ({
      package: { name },
      verdaccioPrivate,
      verdaccioPkgCached: !verdaccioPrivate,
      score: { final: 1, detail: { maintenance: 0, popularity: 1, quality: 1 } },
    });

    const initStorage = async (cachedPackages = false) => {
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: generateRandomStorage(),
          flags: { cachedPackages },
        })
      );
      const storage = new Storage(config, logger);
      await storage.init(config);
      return storage;
    };

    const manifestWith = (name: string, version: string) =>
      ({ ...generatePackageMetadata(name, version), _attachments: {} }) as Manifest;

    const mockWrites = (storage: Storage, name: string) => {
      const plugin = storage.localStorage.getStoragePlugin().getPackageStorage(name);
      vi.spyOn(storage as any, 'getPrivatePackageStorage').mockReturnValue({
        ...plugin,
        savePackage: vi.fn().mockResolvedValue(undefined),
      });
    };

    describe('getCachedPackageNames', () => {
      test('should list only non-private packages, sorted', async () => {
        const storage = await initStorage();
        const plugin = storage.localStorage.getStoragePlugin();
        vi.spyOn(plugin, 'get').mockResolvedValue(['published']);
        vi.spyOn(plugin, 'search').mockResolvedValue([
          searchItem('zeta'),
          searchItem('private-one', true),
          searchItem('published'),
          searchItem('@scope/alpha'),
        ] as any);

        await expect(storage.getCachedPackageNames()).resolves.toEqual(['@scope/alpha', 'zeta']);
      });

      test('should reuse one storage scan within the ttl', async () => {
        const storage = await initStorage();
        const plugin = storage.localStorage.getStoragePlugin();
        const search = vi.spyOn(plugin, 'search').mockResolvedValue([searchItem('foo')] as any);

        await Promise.all([storage.getCachedPackageNames(), storage.getCachedPackageNames()]);
        await storage.getCachedPackageNames();
        expect(search).toHaveBeenCalledTimes(1);

        MockDate.set(Date.now() + CACHED_NAMES_TTL_MS + 1);
        try {
          await storage.getCachedPackageNames();
        } finally {
          MockDate.reset();
        }
        expect(search).toHaveBeenCalledTimes(2);
      });

      test('should return nothing when the storage plugin has no search', async () => {
        const storage = await initStorage();
        const plugin = storage.localStorage.getStoragePlugin();
        // @ts-ignore
        plugin.search = undefined;

        await expect(storage.getCachedPackageNames()).resolves.toEqual([]);
      });

      test('should follow writes and removals without scanning the storage again', async () => {
        const storage = await initStorage(true);
        const plugin = storage.localStorage.getStoragePlugin();
        const search = vi
          .spyOn(plugin, 'search')
          .mockResolvedValue([searchItem('a'), searchItem('c')] as any);
        mockWrites(storage, 'b');
        await expect(storage.getCachedPackageNames()).resolves.toEqual(['a', 'c']);

        await (storage as any).writePackage('b', manifestWith('b', '1.0.0'));
        await expect(storage.getCachedPackageNames()).resolves.toEqual(['a', 'b', 'c']);

        (storage as any).forgetCachedPackage('c');
        await expect(storage.getCachedPackageNames()).resolves.toEqual(['a', 'b']);
        expect(search).toHaveBeenCalledTimes(1);
      });

      test('should keep changes made while the index is being scanned', async () => {
        const storage = await initStorage(true);
        const plugin = storage.localStorage.getStoragePlugin();
        const scan = Promise.withResolvers<any[]>();
        vi.spyOn(plugin, 'search').mockReturnValue(scan.promise);
        mockWrites(storage, 'new');
        const pending = storage.getCachedPackageNames();
        await (storage as any).writePackage('new', manifestWith('new', '1.0.0'));
        (storage as any).forgetCachedPackage('gone');
        scan.resolve([searchItem('gone'), searchItem('other')]);
        await expect(pending).resolves.toEqual(['new', 'other']);
        await expect(storage.getCachedPackageNames()).resolves.toEqual(['new', 'other']);
      });

      test('should not restore a removed name when an earlier write finishes indexing', async () => {
        const storage = await initStorage(true);
        const plugin = storage.localStorage.getStoragePlugin();
        vi.spyOn(plugin, 'search').mockResolvedValue([searchItem('gone')] as any);
        mockWrites(storage, 'gone');
        await storage.getCachedPackageNames();

        const started = Promise.withResolvers<void>();
        const privatePackages = Promise.withResolvers<string[]>();
        vi.spyOn(plugin, 'get').mockImplementationOnce(() => {
          started.resolve();
          return privatePackages.promise;
        });
        const pending = (storage as any).writePackage('gone', manifestWith('gone', '1.0.0'));
        await started.promise;
        (storage as any).forgetCachedPackage('gone');
        privatePackages.resolve([]);
        await pending;
        await expect(storage.getCachedPackageNames()).resolves.toEqual([]);
      });

      test('should not list a written package that is private', async () => {
        const storage = await initStorage(true);
        const plugin = storage.localStorage.getStoragePlugin();
        vi.spyOn(plugin, 'get').mockResolvedValue(['mine']);
        vi.spyOn(plugin, 'search').mockResolvedValue([searchItem('a')] as any);
        mockWrites(storage, 'mine');
        await storage.getCachedPackageNames();

        await (storage as any).writePackage('mine', manifestWith('mine', '1.0.0'));
        await expect(storage.getCachedPackageNames()).resolves.toEqual(['a']);
      });
    });

    describe('getCachedPackagesSummaries', () => {
      test('should return only the listed fields of the latest version', async () => {
        const storage = await initStorage();
        vi.spyOn(storage, 'getPackageLocalMetadata').mockResolvedValue(
          manifestWith('foo', '1.0.0')
        );

        const [summary] = await storage.getCachedPackagesSummaries(['foo']);
        expect(summary).toEqual(expect.objectContaining({ name: 'foo', version: '1.0.0' }));
        expect(summary).not.toHaveProperty('readme');
        expect(summary).not.toHaveProperty('dependencies');
        expect(Object.keys(summary.dist ?? {})).toEqual(['tarball', 'unpackedSize']);
      });

      test('should parse each packument once and reuse the summary', async () => {
        const storage = await initStorage();
        const read = vi
          .spyOn(storage, 'getPackageLocalMetadata')
          .mockResolvedValue(manifestWith('foo', '1.0.0'));

        await storage.getCachedPackagesSummaries(['foo']);
        await storage.getCachedPackagesSummaries(['foo']);
        expect(read).toHaveBeenCalledTimes(1);
      });

      test('should take the summary from the manifest being written', async () => {
        const storage = await initStorage(true);
        const read = vi
          .spyOn(storage, 'getPackageLocalMetadata')
          .mockResolvedValue(manifestWith('foo', '1.0.0'));
        mockWrites(storage, 'foo');

        await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([
          expect.objectContaining({ version: '1.0.0' }),
        ]);
        await (storage as any).writePackage('foo', manifestWith('foo', '2.0.0'));
        await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([
          expect.objectContaining({ version: '2.0.0' }),
        ]);
        expect(read).toHaveBeenCalledTimes(1);
      });

      test('should skip manifests without a latest tag', async () => {
        const storage = await initStorage(true);
        const manifest = manifestWith('foo', '1.0.0');
        manifest['dist-tags'] = {};
        vi.spyOn(storage, 'getPackageLocalMetadata').mockResolvedValue(manifest);
        await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([]);
      });

      test('should share reads between concurrent page requests', async () => {
        const storage = await initStorage(true);
        const read = vi
          .spyOn(storage, 'getPackageLocalMetadata')
          .mockResolvedValue(manifestWith('foo', '1.0.0'));
        const pages = await Promise.all([
          storage.getCachedPackagesSummaries(['foo']),
          storage.getCachedPackagesSummaries(['foo']),
        ]);
        expect(read).toHaveBeenCalledTimes(1);
        expect(pages[0]).toHaveLength(1);
        expect(pages[1]).toEqual(pages[0]);
      });

      const pauseSummaryRead = async (storage: Storage) => {
        const started = Promise.withResolvers<void>();
        const reading = Promise.withResolvers<void>();
        vi.spyOn(storage, 'getPackageLocalMetadata').mockImplementation(async () => {
          started.resolve();
          await reading.promise;
          return manifestWith('foo', '1.0.0');
        });
        const pending = storage.getCachedPackagesSummaries(['foo']);
        await started.promise;
        return { pending, finishRead: reading.resolve };
      };

      test('should drop an in-flight summary when the package is removed', async () => {
        const storage = await initStorage(true);
        const { pending, finishRead } = await pauseSummaryRead(storage);
        (storage as any).forgetCachedPackage('foo');
        finishRead();
        await expect(pending).resolves.toEqual([]);
      });

      test('should not let a read started before a write overwrite the written summary', async () => {
        const storage = await initStorage(true);
        mockWrites(storage, 'foo');
        const { pending, finishRead } = await pauseSummaryRead(storage);
        await (storage as any).writePackage('foo', manifestWith('foo', '2.0.0'));
        finishRead();

        await expect(pending).resolves.toEqual([expect.objectContaining({ version: '2.0.0' })]);
        await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([
          expect.objectContaining({ version: '2.0.0' }),
        ]);
      });

      test('should drop the summary on write when the flag is off', async () => {
        const storage = await initStorage();
        const read = vi
          .spyOn(storage, 'getPackageLocalMetadata')
          .mockResolvedValueOnce(manifestWith('foo', '1.0.0'))
          .mockResolvedValueOnce(manifestWith('foo', '2.0.0'));
        mockWrites(storage, 'foo');

        await storage.getCachedPackagesSummaries(['foo']);
        await (storage as any).writePackage('foo', manifestWith('foo', '2.0.0'));
        await expect(storage.getCachedPackagesSummaries(['foo'])).resolves.toEqual([
          expect.objectContaining({ version: '2.0.0' }),
        ]);
        expect(read).toHaveBeenCalledTimes(2);
      });

      test('should skip packages that cannot be read', async () => {
        const storage = await initStorage();
        vi.spyOn(storage, 'getPackageLocalMetadata').mockImplementation(async (name) => {
          if (name === 'broken') {
            throw new Error('corrupt');
          }
          return manifestWith(name, '1.0.0');
        });

        const summaries = await storage.getCachedPackagesSummaries(['broken', 'foo']);
        expect(summaries.map((summary) => summary.name)).toEqual(['foo']);
      });
    });
  });

  describe('getLocalDatabase', () => {
    test('should return no results', async () => {
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: generateRandomStorage(),
        })
      );
      const storage = new Storage(config, logger);
      await storage.init(config);
      await expect(storage.getLocalDatabase()).resolves.toHaveLength(0);
    });

    test('should return single result', async () => {
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: generateRandomStorage(),
          publish: { allow_offline: true },
        })
      );
      const req = httpMocks.createRequest({
        method: 'GET',
        connection: { remoteAddress: fakeHost },
        headers: {
          host: 'host',
        },
        url: '/',
      });
      const storage = new Storage(config, logger);
      await storage.init(config);
      const manifest = generatePackageMetadata('foo');
      const ac = new AbortController();
      await storage.updateManifest(manifest, {
        signal: ac.signal,
        name: 'foo',
        uplinksLook: false,
        requestOptions: {
          headers: req.headers as any,
          protocol: req.protocol,
          host: req.get('host') as string,
        },
      });
      const response = await storage.getLocalDatabase();
      expect(response).toHaveLength(1);
      expect(response[0]).toEqual(expect.objectContaining({ name: 'foo', version: '1.0.0' }));
    });

    test('should strip readme from package list to reduce memory consumption', async () => {
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: generateRandomStorage(),
          publish: { allow_offline: true },
        })
      );
      const req = httpMocks.createRequest({
        method: 'GET',
        connection: { remoteAddress: fakeHost },
        headers: {
          host: 'host',
        },
        url: '/',
      });
      const storage = new Storage(config, logger);
      await storage.init(config);
      const manifest = generatePackageMetadata('foo');
      // Verify the source metadata has a readme
      expect(manifest.readme).toEqual('# test');
      const ac = new AbortController();
      await storage.updateManifest(manifest, {
        signal: ac.signal,
        name: 'foo',
        uplinksLook: false,
        requestOptions: {
          headers: req.headers as any,
          protocol: req.protocol,
          host: req.get('host') as string,
        },
      });
      const response = await storage.getLocalDatabase();
      expect(response).toHaveLength(1);
      // readme should be stripped from package list results
      expect(response[0].readme).toEqual('');
    });
  });

  describe('tokens', () => {
    describe('saveToken', () => {
      test('should retrieve tokens created', async () => {
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        await storage.saveToken({
          user: 'foo',
          token: 'secret',
          key: 'key',
          created: 'created',
          readonly: true,
        });
        const tokens = await storage.readTokens({ user: 'foo' });
        expect(tokens).toEqual([
          { user: 'foo', token: 'secret', key: 'key', readonly: true, created: 'created' },
        ]);
      });

      test('should delete a token created', async () => {
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const storage = new Storage(config, logger);
        await storage.init(config);
        await storage.saveToken({
          user: 'foo',
          token: 'secret',
          key: 'key',
          created: 'created',
          readonly: true,
        });
        const tokens = await storage.readTokens({ user: 'foo' });
        expect(tokens).toHaveLength(1);
        await storage.deleteToken('foo', 'key');
        const tokens2 = await storage.readTokens({ user: 'foo' });
        expect(tokens2).toHaveLength(0);
      });
    });
  });

  describe('removeTarball', () => {
    test('should fail on remove tarball of package does not exist', async () => {
      const username = 'foouser';
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: generateRandomStorage(),
        })
      );
      const storage = new Storage(config, logger);
      await storage.init(config);
      await expect(storage.removeTarball('foo', 'foo-1.0.0.tgz', 'rev', username)).rejects.toThrow(
        API_ERROR.NO_PACKAGE
      );
    });
  });

  describe('removePackage', () => {
    test('should remove entirely a package', async () => {
      const username = 'foouser';
      const config = new Config(
        configExample({
          ...getDefaultConfig(),
          storage: generateRandomStorage(),
          publish: { allow_offline: true },
        })
      );
      const req = httpMocks.createRequest({
        method: 'GET',
        connection: { remoteAddress: fakeHost },
        headers: {
          host: fakeHost,
          [HEADERS.FORWARDED_PROTO]: 'http',
        },
        url: '/',
      });
      const storage = new Storage(config, logger);
      await storage.init(config);

      const manifest = generatePackageMetadata('foo');
      const ac = new AbortController();
      // 1. publish a package
      await storage.updateManifest(manifest, {
        signal: ac.signal,
        name: 'foo',
        uplinksLook: false,
        requestOptions: {
          headers: req.headers as any,
          protocol: req.protocol,
          host: req.get('host') as string,
        },
      });
      // 2. request package (should be available in the local cache)
      const manifest1 = (await storage.getPackageByOptions({
        name: 'foo',
        uplinksLook: false,
        requestOptions: {
          headers: req.headers as any,
          protocol: req.protocol,
          host: req.get('host') as string,
        },
      })) as Manifest;
      const _rev = manifest1._rev;
      // 3. remove the tarball
      await expect(
        storage.removeTarball(manifest1.name, 'foo-1.0.0.tgz', _rev, username)
      ).resolves.toBeDefined();
      // 4. remove the package
      await storage.removePackage(manifest1.name, _rev, username);
      // 5. fails if package does not exist anymore in storage
      await expect(
        storage.getPackageByOptions({
          name: 'foo',
          uplinksLook: false,
          requestOptions: {
            headers: req.headers as any,
            protocol: req.protocol,
            host: req.get('host') as string,
          },
        })
      ).rejects.toThrow('package does not exist on uplink: foo');
    });

    test('ok to remove package as non-owner without check', async () => {
      const config = getConfig('publishWithOwnerDefault.yaml');
      const storage = new Storage(config, logger);
      await storage.init(config);
      const owner = 'fooUser';
      const options = { ...defaultRequestOptions, username: owner };

      // 1. publish a package
      const bodyNewManifest = generatePackageMetadata('foo', '1.0.0');
      await storage.updateManifest(bodyNewManifest, {
        signal: new AbortController().signal,
        name: 'foo',
        uplinksLook: true,
        requestOptions: options,
      });
      // 2. request package (should be available in the local cache)
      const manifest1 = (await storage.getPackageByOptions({
        name: 'foo',
        uplinksLook: false,
        requestOptions: options,
      })) as Manifest;
      const _rev = manifest1._rev;
      // 3. remove the tarball as other user
      const nonOwner = 'barUser';
      await expect(
        storage.removeTarball(manifest1.name, 'foo-1.0.0.tgz', _rev, nonOwner)
      ).resolves.toBeDefined();
      // 4. remove the package as other user
      await storage.removePackage(manifest1.name, _rev, nonOwner);
      // 5. fails if package does not exist anymore in storage
      await expect(
        storage.getPackageByOptions({
          name: 'foo',
          uplinksLook: false,
          requestOptions: options,
        })
      ).rejects.toThrow('package does not exist on uplink: foo');
    });

    test('should fail as non-owner with check', async () => {
      const config = getConfig('publishWithOwnerAndCheck.yaml');
      const storage = new Storage(config, logger);
      await storage.init(config);
      const owner = 'fooUser';
      const options = { ...defaultRequestOptions, username: owner };

      // 1. publish a package
      const bodyNewManifest = generatePackageMetadata('foo', '1.0.0');
      await storage.updateManifest(bodyNewManifest, {
        signal: new AbortController().signal,
        name: 'foo',
        uplinksLook: true,
        requestOptions: options,
      });
      // 2. request package (should be available in the local cache)
      const manifest1 = (await storage.getPackageByOptions({
        name: 'foo',
        uplinksLook: false,
        requestOptions: options,
      })) as Manifest;
      const _rev = manifest1._rev;
      // 3. try removing the tarball
      const nonOwner = 'barUser';
      await expect(
        storage.removeTarball(manifest1.name, 'foo-1.0.0.tgz', _rev, nonOwner)
      ).rejects.toThrow();
      // 4. try removing the package
      await expect(storage.removePackage(manifest1.name, _rev, nonOwner)).rejects.toThrow();
    });
  });

  describe('getPackageByOptions()', () => {
    describe('with uplinks', () => {
      test('should get 201 and merge from uplink', async () => {
        nock(domain).get('/foo').reply(201, fooManifest);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.getPackageByOptions({
            name: 'foo',
            uplinksLook: true,
            requestOptions: {
              headers: req.headers as any,
              protocol: req.protocol,
              host: req.get('host') as string,
            },
          })
        ).resolves.toEqual(
          expect.objectContaining({
            name: 'foo',
            versions: expect.objectContaining({
              '1.0.0': expect.objectContaining({
                name: expect.any(String),
                version: expect.any(String),
                description: expect.any(String),
                main: expect.any(String),
                scripts: expect.any(Object),
                keywords: expect.any(Array),
                author: expect.objectContaining({
                  name: expect.any(String),
                  email: expect.any(String),
                }),
                license: expect.any(String),
                dependencies: expect.any(Object),
                readmeFilename: expect.any(String),
                _id: expect.any(String),
                _npmVersion: expect.any(String),
                _npmUser: expect.objectContaining({
                  name: expect.any(String),
                }),
                dist: expect.objectContaining({
                  integrity: expect.any(String),
                  shasum: expect.any(String),
                  tarball: expect.any(String),
                }),
                contributors: expect.any(Array),
              }),
            }),
            time: expect.any(Object),
            users: expect.any(Object),
            'dist-tags': expect.any(Object),
            maintainers: expect.any(Array),
            _rev: expect.any(String),
            _id: expect.any(String),
            readme: expect.any(String),
            _attachments: expect.any(Object),
          })
        );
      });

      test('should get 201 and merge from uplink with version', async () => {
        nock(domain).get('/foo').reply(201, fooManifest);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.getPackageByOptions({
            name: 'foo',
            version: '1.0.0',
            uplinksLook: true,
            requestOptions: {
              headers: req.headers as any,
              protocol: req.protocol,
              host: req.get('host') as string,
            },
          })
        ).resolves.toEqual(expect.objectContaining({ name: 'foo' }));
      });

      test('should get 201 and merge from uplink with dist-tag', async () => {
        nock(domain).get('/foo').reply(201, fooManifest);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.getPackageByOptions({
            name: 'foo',
            version: 'latest',
            uplinksLook: true,
            requestOptions: {
              headers: req.headers as any,
              protocol: req.protocol,
              host: req.get('host') as string,
            },
          })
        ).resolves.toEqual(expect.objectContaining({ name: 'foo' }));
      });

      test('should get 404 for version does not exist', async () => {
        nock(domain).get('/foo').reply(201, fooManifest);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.getPackageByOptions({
            name: 'foo',
            version: '1.0.0-does-not-exist',
            uplinksLook: true,
            requestOptions: {
              headers: req.headers as any,
              protocol: req.protocol,
              host: req.get('host') as string,
            },
          })
        ).rejects.toThrow(
          errorUtils.getNotFound("this version doesn't exist: 1.0.0-does-not-exist")
        );
      });

      test('should get 404', async () => {
        nock(domain).get('/foo2').reply(404);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            uplinks: {
              npmjs: {
                url: domain,
              },
            },
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.getPackageByOptions({
            name: 'foo2',
            uplinksLook: true,
            requestOptions: {
              headers: req.headers as any,
              protocol: req.protocol,
              host: req.get('host') as string,
            },
          })
        ).rejects.toThrow(errorUtils.getNotFound());
      });

      test('should get ETIMEDOUT with uplink', { retry: 3 }, async () => {
        const timeoutErr: any = new Error('ETIMEDOUT');
        timeoutErr.code = 'ETIMEDOUT';
        nock(domain).get('/foo3').replyWithError(timeoutErr);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            uplinks: {
              npmjs: {
                url: domain,
              },
            },
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);
        await expect(
          storage.getPackageByOptions({
            name: 'foo3',
            uplinksLook: true,
            retry: { limit: 0 },
            requestOptions: {
              headers: req.headers as any,
              protocol: req.protocol,
              host: req.get('host') as string,
            },
          })
        ).rejects.toThrow(errorUtils.getServiceUnavailable(API_ERROR.SERVER_TIME_OUT));
      });

      test('should fetch abbreviated version of manifest', async () => {
        const fooManifest = generateLocalPackageMetadata('foo', '1.0.0');
        nock(domain).get('/foo').reply(201, fooManifest);
        const config = new Config(
          configExample({
            ...getDefaultConfig(),
            storage: generateRandomStorage(),
          })
        );
        const req = httpMocks.createRequest({
          method: 'GET',
          connection: { remoteAddress: fakeHost },
          headers: {
            host: fakeHost,
            [HEADERS.FORWARDED_PROTO]: 'http',
          },
          url: '/',
        });
        const storage = new Storage(config, logger);
        await storage.init(config);

        const manifest = (await storage.getPackageByOptions({
          name: 'foo',
          uplinksLook: true,
          requestOptions: {
            headers: req.headers as any,
            protocol: req.protocol,
            host: req.get('host') as string,
          },
          abbreviated: true,
        })) as AbbreviatedManifest;
        const { versions, name } = manifest;
        expect(name).toEqual('foo');
        expect(Object.keys(versions)).toEqual(['1.0.0']);
        expect(manifest[DIST_TAGS]).toEqual({ latest: '1.0.0' });
        const version = versions['1.0.0'];
        expect(Object.keys(version)).toEqual([
          'name',
          'version',
          'deprecated',
          'bin',
          'dist',
          'engines',
          'funding',
          'directories',
          'dependencies',
          'devDependencies',
          'peerDependencies',
          'optionalDependencies',
          'bundleDependencies',
          'cpu',
          'os',
          'peerDependenciesMeta',
          'acceptDependencies',
          '_hasShrinkwrap',
          'hasInstallScript',
        ]);
        expect(manifest.modified).toBeDefined();
        // special case for pnpm/rfcs/pull/2
        expect(manifest.time).toBeDefined();
        // fields must not have
        // @ts-expect-error
        expect(manifest._attachments).not.toBeDefined();
        // the abbreviated (install-v1) format must exclude the readme and
        // internal CouchDB fields — that is its whole point
        // @ts-expect-error
        expect(manifest.readme).not.toBeDefined();
        // @ts-expect-error
        expect(manifest.readmeFilename).not.toBeDefined();
        // @ts-expect-error
        expect(manifest._id).not.toBeDefined();
        // @ts-expect-error
        expect(manifest._rev).not.toBeDefined();
        expect(Object.keys(manifest)).toEqual(['name', DIST_TAGS, 'versions', 'modified', 'time']);
      });
    });
  });
});
