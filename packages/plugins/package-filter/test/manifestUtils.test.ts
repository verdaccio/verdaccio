import { describe, expect, test } from 'vitest';

import { DIST_TAGS } from '@verdaccio/core';
import type { Manifest } from '@verdaccio/types';

import {
  cleanupDistFiles,
  cleanupTime,
  getLatestVersion,
  setupCreatedAndModified,
  setupLatestTag,
} from '../src/utils/manifestUtils';

function createManifest(overrides: Partial<Manifest> = {}): Manifest {
  return {
    name: 'test-pkg',
    [DIST_TAGS]: { latest: '1.0.0' },
    versions: {},
    time: {},
    _distfiles: {},
    _attachments: {},
    _uplinks: {},
    _rev: '1-abc',
    ...overrides,
  } as unknown as Manifest;
}

describe('cleanupDistFiles', () => {
  test('removes _distfiles entries not referenced by any version', () => {
    const manifest = createManifest({
      versions: {
        '1.0.0': { dist: { tarball: 'https://registry.npmjs.org/test-pkg/-/test-pkg-1.0.0.tgz' } },
      } as any,
      _distfiles: {
        'test-pkg-1.0.0.tgz': {
          url: 'https://registry.npmjs.org/test-pkg/-/test-pkg-1.0.0.tgz',
          sha: '',
        },
        'test-pkg-0.9.0.tgz': {
          url: 'https://registry.npmjs.org/test-pkg/-/test-pkg-0.9.0.tgz',
          sha: '',
        },
      } as any,
    });
    cleanupDistFiles(manifest);
    expect(Object.keys(manifest._distfiles)).toEqual(['test-pkg-1.0.0.tgz']);
  });

  test('retains _distfiles entries referenced by a version', () => {
    const url = 'https://registry.npmjs.org/test-pkg/-/test-pkg-2.0.0.tgz';
    const manifest = createManifest({
      versions: {
        '2.0.0': { dist: { tarball: url } },
      } as any,
      _distfiles: {
        'test-pkg-2.0.0.tgz': { url, sha: '' },
      } as any,
    });
    cleanupDistFiles(manifest);
    expect(manifest._distfiles['test-pkg-2.0.0.tgz'].url).toBe(url);
  });

  test('handles multiple versions sharing the same tarball URL', () => {
    const sharedUrl = 'https://registry.npmjs.org/test-pkg/-/test-pkg-1.0.0.tgz';
    const manifest = createManifest({
      versions: {
        '1.0.0': { dist: { tarball: sharedUrl } },
        '1.0.0-alias': { dist: { tarball: sharedUrl } },
      } as any,
      _distfiles: {
        'test-pkg-1.0.0.tgz': { url: sharedUrl, sha: '' },
        'test-pkg-orphan.tgz': {
          url: 'https://registry.npmjs.org/test-pkg/-/test-pkg-orphan.tgz',
          sha: '',
        },
      } as any,
    });
    cleanupDistFiles(manifest);
    expect(Object.keys(manifest._distfiles)).toEqual(['test-pkg-1.0.0.tgz']);
  });
});

describe('cleanupTime', () => {
  test('handles manifest without time property', () => {
    const manifest = createManifest({ time: undefined });
    expect(() => cleanupTime(manifest)).not.toThrow();
  });
});

describe('getLatestVersion', () => {
  test('falls back to semver sort when no time data', () => {
    const manifest = createManifest({ time: undefined });
    const result = getLatestVersion(manifest, ['1.0.0', '3.0.0', '2.0.0']);
    expect(result).toBe('3.0.0');
  });

  test('returns undefined when timedVersions is empty', () => {
    const manifest = createManifest({
      time: { '1.0.0': '2020-01-01' },
    });
    // Pass versions that have no time entries
    const result = getLatestVersion(manifest, ['9.9.9']);
    expect(result).toBeUndefined();
  });
});

describe('setupLatestTag', () => {
  test('returns early when all versions are already tagged', () => {
    const manifest = createManifest({
      [DIST_TAGS]: { beta: '1.0.0-beta' },
      versions: {
        '1.0.0-beta': { name: 'test-pkg', version: '1.0.0-beta' },
      } as any,
    });
    // The only version is already tagged as 'beta', so untaggedVersions is empty
    setupLatestTag(manifest);
    expect(manifest[DIST_TAGS].latest).toBeUndefined();
  });

  test('assigns latest to pre-release when no stable versions exist', () => {
    const manifest = createManifest({
      [DIST_TAGS]: {},
      versions: {
        '1.0.0-alpha': { name: 'test-pkg', version: '1.0.0-alpha' },
        '2.0.0-beta': { name: 'test-pkg', version: '2.0.0-beta' },
      } as any,
      time: {
        '1.0.0-alpha': '2020-01-01T00:00:00.000Z',
        '2.0.0-beta': '2021-01-01T00:00:00.000Z',
      },
    });
    setupLatestTag(manifest);
    expect(manifest[DIST_TAGS].latest).toBe('2.0.0-beta');
  });

  describe('with the original latest version', () => {
    const multiTrack = () =>
      createManifest({
        [DIST_TAGS]: {},
        versions: {
          '4.22.0': { name: 'test-pkg', version: '4.22.0' },
          '5.2.0': { name: 'test-pkg', version: '5.2.0' },
          '4.22.1': { name: 'test-pkg', version: '4.22.1' },
          '4.22.2': { name: 'test-pkg', version: '4.22.2' },
        } as any,
        time: {
          '4.22.0': '2025-12-01T16:23:07.582Z',
          '5.2.0': '2025-12-01T16:23:57.541Z',
          '4.22.1': '2025-12-01T20:50:41.122Z',
          '4.22.2': '2026-05-11T18:50:00.007Z',
        },
      });

    test('picks the newest version of the same major line', () => {
      const manifest = multiTrack();
      setupLatestTag(manifest, '5.2.1');
      expect(manifest[DIST_TAGS].latest).toBe('5.2.0');
    });

    test('falls back to another major line when none of the same major remains', () => {
      const manifest = multiTrack();
      delete manifest.versions['5.2.0'];
      setupLatestTag(manifest, '5.2.1');
      expect(manifest[DIST_TAGS].latest).toBe('4.22.2');
    });

    test('picks a same-major stable version even when a custom tag references it', () => {
      const manifest = multiTrack();
      manifest[DIST_TAGS]['latest-5'] = '5.2.0';
      setupLatestTag(manifest, '5.2.1');
      expect(manifest[DIST_TAGS].latest).toBe('5.2.0');
      expect(manifest[DIST_TAGS]['latest-5']).toBe('5.2.0');
    });

    test('prefers a stable version of another major over a same-major pre-release', () => {
      const manifest = multiTrack();
      delete manifest.versions['5.2.0'];
      manifest.versions['5.3.0-beta.1'] = { name: 'test-pkg', version: '5.3.0-beta.1' } as any;
      manifest.time['5.3.0-beta.1'] = '2026-06-01T00:00:00.000Z';
      setupLatestTag(manifest, '5.2.1');
      expect(manifest[DIST_TAGS].latest).toBe('4.22.2');
    });

    test('ignores the major line when the original latest is not a valid version', () => {
      const manifest = multiTrack();
      setupLatestTag(manifest, 'not-a-version');
      expect(manifest[DIST_TAGS].latest).toBe('4.22.2');
    });
  });

  test('assigns latest to pre-release without time data', () => {
    const manifest = createManifest({
      [DIST_TAGS]: {},
      versions: {
        '1.0.0-alpha': { name: 'test-pkg', version: '1.0.0-alpha' },
        '2.0.0-beta': { name: 'test-pkg', version: '2.0.0-beta' },
      } as any,
      time: undefined,
    });
    setupLatestTag(manifest);
    expect(manifest[DIST_TAGS].latest).toBe('2.0.0-beta');
  });
});

describe('setupCreatedAndModified', () => {
  test('sets created to the earliest and modified to the latest publish time', () => {
    const manifest = createManifest({
      time: {
        '1.0.0': '2020-01-01T00:00:00.000Z',
        '2.0.0': '2022-06-01T00:00:00.000Z',
        '3.0.0': '2021-01-01T00:00:00.000Z',
      },
    });

    setupCreatedAndModified(manifest);

    expect(manifest.time!.created).toBe('2020-01-01T00:00:00.000Z');
    expect(manifest.time!.modified).toBe('2022-06-01T00:00:00.000Z');
  });

  test('is order-independent', () => {
    const manifest = createManifest({
      time: {
        '3.0.0': '2021-01-01T00:00:00.000Z',
        '1.0.0': '2020-01-01T00:00:00.000Z',
        '2.0.0': '2022-06-01T00:00:00.000Z',
      },
    });

    setupCreatedAndModified(manifest);

    expect(manifest.time!.created).toBe('2020-01-01T00:00:00.000Z');
    expect(manifest.time!.modified).toBe('2022-06-01T00:00:00.000Z');
  });

  test('honours millisecond precision', () => {
    const manifest = createManifest({
      time: {
        '1.0.0': '2024-01-01T00:00:00.000Z',
        '1.0.1': '2024-01-01T00:00:00.123Z',
      },
    });

    setupCreatedAndModified(manifest);

    expect(manifest.time!.created).toBe('2024-01-01T00:00:00.000Z');
    expect(manifest.time!.modified).toBe('2024-01-01T00:00:00.123Z');
  });

  test('does not set created/modified for an empty time object', () => {
    const manifest = createManifest({ time: {} });

    setupCreatedAndModified(manifest);

    expect(manifest.time!.created).toBeUndefined();
    expect(manifest.time!.modified).toBeUndefined();
  });

  test('handles manifest without time property', () => {
    const manifest = createManifest({ time: undefined });
    expect(() => setupCreatedAndModified(manifest)).not.toThrow();
  });
});
