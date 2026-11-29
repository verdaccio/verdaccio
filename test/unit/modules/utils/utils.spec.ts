import { describe, expect, test, vi } from 'vitest';

import { authorUtils } from '@verdaccio/core';

const { GENERIC_AVATAR, generateGravatarUrl } = authorUtils;

import { DIST_TAGS } from '../../../../src/lib/constants';
import { logger, setup } from '../../../../src/lib/logger';
import {
  getVersion,
  hasSearch,
  hasTarball,
  normalizeDistTags,
  parseReadme,
  sortByName,
} from '../../../../src/lib/utils';

setup({});

describe('Utilities', () => {
  test('hasSearch is enabled unless showSearch is false', () => {
    expect(hasSearch({} as any)).toBe(true);
    expect(hasSearch({ web: { showSearch: true } } as any)).toBe(true);
    expect(hasSearch({ web: { showSearch: false } } as any)).toBe(false);
  });

  const metadata: any = {
    name: 'npm_test',
    versions: {
      '1.0.0': {
        dist: {
          tarball: 'http://fake.verdaccio.org/npm_test/-/npm_test-1.0.0.tgz',
        },
      },
      '1.0.1': {
        dist: {
          tarball: 'http://fake.verdaccio.org/npm_test/-/npm_test-1.0.1.tgz',
        },
      },
    },
  };

  const cloneMetadata = (pkg = metadata) => Object.assign({}, pkg);

  describe('API utilities', () => {
    describe('Sort packages', () => {
      const packages = [
        {
          name: 'ghc',
        },
        {
          name: 'abc',
        },
        {
          name: 'zxy',
        },
      ];
      test('should order ascending', () => {
        expect(sortByName(packages)).toEqual([
          {
            name: 'abc',
          },
          {
            name: 'ghc',
          },
          {
            name: 'zxy',
          },
        ]);
      });

      test('should order descending', () => {
        expect(sortByName(packages, false)).toEqual([
          {
            name: 'zxy',
          },
          {
            name: 'ghc',
          },
          {
            name: 'abc',
          },
        ]);
      });
    });

    describe('normalizeDistTags', () => {
      test('should delete a invalid latest version', () => {
        const pkg = cloneMetadata();
        pkg[DIST_TAGS] = {
          latest: '20000',
        };

        normalizeDistTags(pkg);

        expect(Object.keys(pkg[DIST_TAGS])).toHaveLength(0);
      });

      test('should define last published version as latest', () => {
        const pkg = cloneMetadata();
        pkg[DIST_TAGS] = {};

        normalizeDistTags(pkg);

        expect(pkg[DIST_TAGS]).toEqual({ latest: '1.0.1' });
      });

      test('should define last published version as latest with a custom dist-tag', () => {
        const pkg = cloneMetadata();
        pkg[DIST_TAGS] = {
          beta: '1.0.1',
        };

        normalizeDistTags(pkg);

        expect(pkg[DIST_TAGS]).toEqual({ beta: '1.0.1', latest: '1.0.1' });
      });

      test('should convert any array of dist-tags to a plain string', () => {
        const pkg = cloneMetadata();
        pkg[DIST_TAGS] = {
          latest: ['1.0.1'],
        };

        normalizeDistTags(pkg);

        expect(pkg[DIST_TAGS]).toEqual({ latest: '1.0.1' });
      });
    });

    describe('getVersion', () => {
      test('should get the right version', () => {
        expect(getVersion(cloneMetadata(), '1.0.0')).toEqual(metadata.versions['1.0.0']);
        expect(getVersion(cloneMetadata(), 'v1.0.0')).toEqual(metadata.versions['1.0.0']);
      });

      test('should skip version keys that are not valid semver during loose lookup', () => {
        const versions = {
          '10000000000000000.0.0': {
            dist: {
              tarball: 'http://fake.verdaccio.org/npm_test/-/npm_test-10000000000000000.0.0.tgz',
            },
          },
          'not-a-semver': {
            dist: {
              tarball: 'http://fake.verdaccio.org/npm_test/-/npm_test-not-a-semver.tgz',
            },
          },
          ...metadata.versions,
        };

        expect(getVersion({ name: 'npm_test', versions } as any, 'v1.0.1')).toEqual(
          metadata.versions['1.0.1']
        );
        expect(getVersion({ name: 'npm_test', versions } as any, '10000000000000000.0.0')).toEqual(
          versions['10000000000000000.0.0']
        );
        expect(getVersion({ name: 'npm_test', versions } as any, 'v2.0.0')).toBeUndefined();
      });

      test('should return nothing on get non existing version', () => {
        expect(getVersion(cloneMetadata(), '0')).toBeUndefined();
        expect(getVersion(cloneMetadata(), '2.0.0')).toBeUndefined();
        expect(getVersion(cloneMetadata(), 'v2.0.0')).toBeUndefined();
        expect(getVersion(cloneMetadata(), undefined)).toBeUndefined();
        expect(getVersion(cloneMetadata(), null)).toBeUndefined();
        expect(getVersion(cloneMetadata(), 2)).toBeUndefined();
        expect(getVersion(cloneMetadata(), 'constructor')).toBeUndefined();
        expect(getVersion(cloneMetadata(), 'toString')).toBeUndefined();
      });
    });
  });

  describe('User utilities', () => {
    test('should generate gravatar url with email', () => {
      const gravatarUrl: string = generateGravatarUrl('user@verdaccio.org');

      expect(gravatarUrl).toMatch('https://www.gravatar.com/avatar/');
      expect(gravatarUrl).not.toMatch('000000000');
    });

    test('should generate generic gravatar url', () => {
      const gravatarUrl: string = generateGravatarUrl();

      expect(gravatarUrl).toMatch(GENERIC_AVATAR);
    });
  });

  describe('parseReadme', () => {
    test('should show error for no readme data', () => {
      const noData = '';
      const spy = vi.spyOn(logger, 'info');
      expect(parseReadme('testPackage', noData)).toEqual('ERROR: No README data found!');
      expect(spy).toHaveBeenCalledWith(
        { packageName: 'testPackage' },
        '@{packageName}: No readme found'
      );
    });
  });

  describe('hasTarball', () => {
    test('should return true when tarball filename matches a version', () => {
      expect(hasTarball(metadata, 'npm_test-1.0.0.tgz')).toBe(true);
    });

    test('should return false when tarball filename does not match', () => {
      expect(hasTarball(metadata, 'npm_test-2.0.0.tgz')).toBe(false);
    });

    test('should return false for empty versions', () => {
      expect(hasTarball({ versions: {} } as any, 'npm_test-1.0.0.tgz')).toBe(false);
    });

    test('should return false when versions is undefined', () => {
      expect(hasTarball({} as any, 'npm_test-1.0.0.tgz')).toBe(false);
    });

    test('should return false when dist is missing', () => {
      const pkg = { versions: { '1.0.0': {} } } as any;
      expect(hasTarball(pkg, 'pkg-1.0.0.tgz')).toBe(false);
    });

    test('should not match partial filenames', () => {
      expect(hasTarball(metadata, 'test-1.0.0.tgz')).toBe(false);
    });
  });
});
