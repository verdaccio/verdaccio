import path from 'node:path';
import { afterEach, beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

import type { pluginUtils } from '@verdaccio/core';
import { fileUtils } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';

import LocalDatabase, { ERROR_DB_LOCKED } from '../src/local-database';
import type { ILocalFSPackageManager } from '../src/local-fs';

const TEMP_FOLDER = 'local-storage-plugin';
const STORAGE_FOLDER = 'storage';
const PRIVATE_FOLDER = 'private';
const PACKAGE_PATH_ERROR =
  'package-specific storage path is not under the configured storage directory or is invalid';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const mockWrite = vi.fn((path, data) => Promise.resolve());
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const mockmkdir = vi.fn((path, options) => Promise.resolve());
// eslint-disable-next-line @typescript-eslint/no-unused-vars
const mockRead = vi.fn((path) => Promise.resolve());

vi.mock('../src/fs', () => ({
  mkdirPromise: (path: string, options?: any) => mockmkdir(path, options),
  readFilePromise: (path: string) => mockRead(path),
  writeFilePromise: (path: string, data: string) => mockWrite(path, data),
}));

beforeAll(async () => {
  await setup({});
});

const getOptionsPlugin = (): pluginUtils.PluginOptions => ({
  logger,
  // @ts-expect-error
  config: null,
});

let locaDatabase: LocalDatabase;

describe('Local Database', () => {
  let tmpFolder: string;
  beforeEach(async () => {
    tmpFolder = await fileUtils.createTempFolder(TEMP_FOLDER);
    const tempFolder = path.join(tmpFolder, 'verdaccio-test.yaml');
    locaDatabase = new LocalDatabase(
      // @ts-expect-error
      {
        storage: STORAGE_FOLDER,
        configPath: tempFolder,
        checkSecretKey: () => 'fooX',
        packages: {
          'local-private-package': {
            access: ['$all'],
            publish: ['$authenticated'],
            storage: PRIVATE_FOLDER,
          },
          '**': {
            access: ['$all'],
            publish: ['$authenticated'],
          },
        },
      },
      getOptionsPlugin().logger
    );
    await (locaDatabase as any).init();
    (locaDatabase as any).clean();
  });

  afterEach(() => {
    vi.resetAllMocks();
    vi.clearAllMocks();
  });

  test('matches literal search text without treating punctuation as a pattern', async () => {
    const results = [{ name: 'one.two' }, { name: 'one-two' }];
    const query = { text: '.', maintenance: 0, popularity: 0, quality: 0 };
    expect(await locaDatabase.filterByQuery(results, query)).toEqual([results[0]]);
    expect(await locaDatabase.filterByQuery(results, { ...query, text: '' })).toEqual(results);
  });

  test('should create an instance', async () => {
    expect(locaDatabase).toBeDefined();
    const data = await locaDatabase.get();
    expect(data).toEqual([]);
  });

  test('should create database file', async () => {
    const databaseFile = path.join(tmpFolder, STORAGE_FOLDER, fileUtils.Files.DatabaseName);
    expect(databaseFile).toBeDefined();
    expect(mockWrite).toHaveBeenCalledWith(databaseFile, expect.any(String));
  });

  test('should display log error if fails on load database', async () => {
    mockRead.mockImplementation(() => {
      throw Error();
    });
    const tmpFolder = await fileUtils.createTempFolder(TEMP_FOLDER);
    const tempFolder = path.join(tmpFolder, 'verdaccio-test.yaml');
    const instance = new LocalDatabase(
      // @ts-expect-error
      {
        storage: STORAGE_FOLDER,
        config_path: tempFolder,
      },
      getOptionsPlugin().logger
    );

    await expect(instance.init()).rejects.toEqual(new Error(ERROR_DB_LOCKED));
    // expect(getOptionsPlugin().logger.error).toHaveBeenCalled();
  });

  describe('should handle secret', () => {
    test('should create get secret', async () => {
      const secretKey = await locaDatabase.getSecret();
      expect(secretKey).toBeDefined();
      expect(typeof secretKey === 'string').toBeTruthy();
    });

    test('should create set secret', async () => {
      await locaDatabase.setSecret('foooo');
      const fetchedSecretKey = await locaDatabase.getSecret();
      expect('foooo').toBe(fetchedSecretKey);
    });
  });

  test.todo('write tarball');
  test.todo('read tarball');

  describe('getPackageStorage', () => {
    test('should get default storage', () => {
      const pkgName = 'some-random-package';
      const storage = locaDatabase.getPackageStorage(pkgName);
      expect(storage).toBeDefined();

      const storagePath = path
        .normalize((storage as ILocalFSPackageManager).path)
        .toLowerCase()
        .replace(/\\/g, '/');
      expect(storagePath).toMatch(
        new RegExp(`\/verdaccio-${TEMP_FOLDER}-.*\/${STORAGE_FOLDER}\/${pkgName}`)
      );
    });

    test('should get scoped package storage', () => {
      const pkgName = '@scope/foo';
      const storage = locaDatabase.getPackageStorage(pkgName);
      expect(storage).toBeDefined();

      const storagePath = path
        .normalize((storage as ILocalFSPackageManager).path)
        .toLowerCase()
        .replace(/\\/g, '/');
      expect(storagePath).toMatch(
        new RegExp(`\/verdaccio-${TEMP_FOLDER}-.*\/${STORAGE_FOLDER}\/@scope\/foo`)
      );
    });

    test('should use custom storage for scoped package pattern', () => {
      const database = new LocalDatabase(
        // @ts-expect-error
        {
          storage: STORAGE_FOLDER,
          configPath: path.join(tmpFolder, 'scoped-custom.yaml'),
          checkSecretKey: () => 'fooX',
          packages: {
            '@myorg/*': {
              access: ['$all'],
              publish: ['$authenticated'],
              storage: PRIVATE_FOLDER,
            },
            '**': {
              access: ['$all'],
              publish: ['$authenticated'],
            },
          },
        },
        getOptionsPlugin().logger
      );

      const pkgName = '@myorg/bar';
      const storage = database.getPackageStorage(pkgName);
      expect(storage).toBeDefined();

      const storagePath = path
        .normalize((storage as ILocalFSPackageManager).path)
        .toLowerCase()
        .replace(/\\/g, '/');
      expect(storagePath).toMatch(
        new RegExp(
          `\/verdaccio-${TEMP_FOLDER}-.*\/${STORAGE_FOLDER}\/${PRIVATE_FOLDER}\/@myorg\/bar`
        )
      );
    });

    test('should keep scoped package storage inside custom storage directory', () => {
      const database = new LocalDatabase(
        // @ts-expect-error
        {
          storage: STORAGE_FOLDER,
          configPath: path.join(tmpFolder, 'scoped-containment.yaml'),
          checkSecretKey: () => 'fooX',
          packages: {
            '@myorg/*': {
              access: ['$all'],
              publish: ['$authenticated'],
              storage: PRIVATE_FOLDER,
            },
            '**': {
              access: ['$all'],
              publish: ['$authenticated'],
            },
          },
        },
        getOptionsPlugin().logger
      );

      const storage = database.getPackageStorage('@myorg/bar');
      const storagePath = path.resolve((storage as ILocalFSPackageManager).path);
      const privateStoragePath = path.resolve(path.join(tmpFolder, STORAGE_FOLDER, PRIVATE_FOLDER));

      expect(storagePath.startsWith(privateStoragePath + path.sep)).toBe(true);
    });

    test('should prevent scoped package name traversal escaping storage root', () => {
      expect(() => {
        locaDatabase.getPackageStorage('@scope/../../etc');
      }).toThrow(PACKAGE_PATH_ERROR);

      const database = new LocalDatabase(
        // @ts-expect-error
        {
          storage: STORAGE_FOLDER,
          configPath: path.join(tmpFolder, 'scoped-traversal.yaml'),
          checkSecretKey: () => 'fooX',
          packages: {
            '@myorg/*': {
              access: ['$all'],
              publish: ['$authenticated'],
              storage: PRIVATE_FOLDER,
            },
            '**': {
              access: ['$all'],
              publish: ['$authenticated'],
            },
          },
        },
        getOptionsPlugin().logger
      );

      expect(() => {
        database.getPackageStorage('@myorg/bar/../../../etc');
      }).toThrow(PACKAGE_PATH_ERROR);
    });

    test.each(['@scope/../other', '@scope/foo/../../etc', '@scope//pkg', 'pkg/', '.', './pkg'])(
      'should reject %s, which does not map to a folder of the same name',
      (pkgName) => {
        expect(() => locaDatabase.getPackageStorage(pkgName)).toThrow(PACKAGE_PATH_ERROR);
      }
    );

    test('should warn when a name does not match its folder', () => {
      const warn = vi.spyOn(getOptionsPlugin().logger, 'warn');
      expect(() => locaDatabase.getPackageStorage('@scope//pkg')).toThrow(PACKAGE_PATH_ERROR);
      expect(warn).toHaveBeenCalledWith({ packageName: '@scope//pkg' }, expect.any(String));
      warn.mockRestore();
    });

    test.each(['nul', 'con', '@scope/aux', '@con/foo', 'pkg.'])(
      'should keep a storage folder named %s',
      (pkgName) => {
        const storageRoot = path.resolve(path.join(tmpFolder, STORAGE_FOLDER));
        const storage = locaDatabase.getPackageStorage(pkgName);
        expect(path.resolve((storage as ILocalFSPackageManager).path)).toBe(
          path.resolve(storageRoot, pkgName)
        );
      }
    );

    test('should use custom storage', () => {
      const pkgName = 'local-private-package';
      const storage = locaDatabase.getPackageStorage(pkgName);

      expect(storage).toBeDefined();

      if (storage) {
        const storagePath = path
          .normalize((storage as ILocalFSPackageManager).path)
          .toLowerCase()
          .replace(/\\/g, '/');
        expect(storagePath).toMatch(
          new RegExp(
            `\/verdaccio-${TEMP_FOLDER}-.*\/${STORAGE_FOLDER}\/${PRIVATE_FOLDER}\/${pkgName}`
          )
        );
      }
    });

    test('should prevent path traversal', () => {
      const config = {
        storage: STORAGE_FOLDER,
        configPath: path.join(tmpFolder, 'traversal-test.yaml'),
        checkSecretKey: () => 'fooX',
        packages: {
          'traversal-package': {
            access: ['$all'],
            publish: ['$authenticated'],
            storage: '../../../etc', // Path traversal attempt
          },
        },
      };

      const database = new LocalDatabase(
        // @ts-expect-error
        config,
        getOptionsPlugin().logger
      );

      expect(() => {
        database.getPackageStorage('traversal-package');
      }).toThrow(
        'access-specific storage path is not under the configured storage directory or is invalid'
      );
    });

    test('should prevent package name traversal from custom storage', () => {
      expect(() => {
        locaDatabase.getPackageStorage('..');
      }).toThrow(PACKAGE_PATH_ERROR);

      expect(() => {
        locaDatabase.getPackageStorage('some-random-package/../../../etc');
      }).toThrow(PACKAGE_PATH_ERROR);
    });

    test('should keep package storage inside custom storage directory', () => {
      const pkgName = 'local-private-package';
      const storage = locaDatabase.getPackageStorage(pkgName);
      const storagePath = path.resolve((storage as ILocalFSPackageManager).path);
      const privateStoragePath = path.resolve(path.join(tmpFolder, STORAGE_FOLDER, PRIVATE_FOLDER));

      expect(storagePath.startsWith(privateStoragePath + path.sep)).toBe(true);
    });
  });

  describe('Database CRUD', () => {
    test('should add an item to database', async () => {
      const pkgName = 'jquery';
      const before = await locaDatabase.get();
      expect(before).toHaveLength(0);

      await locaDatabase.add(pkgName);
      const after = await locaDatabase.get();
      expect(after).toHaveLength(1);
    });

    test('should remove an item to database', async () => {
      const pkgName = 'jquery';
      await locaDatabase.add(pkgName);
      await locaDatabase.remove(pkgName);
      const after = await locaDatabase.get();
      expect(after).toHaveLength(0);
    });

    test('should do nothing if an item does not exist', async () => {
      const pkgName = 'jquery';
      await locaDatabase.add(pkgName);
      await expect(locaDatabase.remove('other-package')).resolves.not.toThrow();
      const after = await locaDatabase.get();
      expect(after).toHaveLength(1);
    });
  });

  test.todo('search');
});
