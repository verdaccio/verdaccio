import MockDate from 'mockdate';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';

import { packageMeta } from './__partials__/packageMeta';
import {
  fileSizeSI,
  formatDate,
  formatDateDistance,
  formatLicense,
  formatRepository,
  getLastUpdatedPackageTime,
  getRecentReleases,
  getUplink,
} from './utils';

describe('formatLicense', (): void => {
  beforeEach(() => {
    MockDate.set(new Date());
  });

  afterEach(() => {
    MockDate.reset();
  });

  test('should check license field different values', (): void => {
    expect(formatLicense('MIT')).toEqual('MIT');
  });

  test('should check license field for object value', (): void => {
    const license = { type: 'ISC', url: 'https://opensource.org/licenses/ISC' };
    expect(formatLicense(license)).toEqual('ISC');
  });

  test('should check license field for other value', (): void => {
    expect(formatLicense(null)).toBeUndefined();
    expect(formatLicense({})).toBeUndefined();
    expect(formatLicense([])).toBeUndefined();
  });
});

describe('formatRepository', (): void => {
  test('should check repository field different values', (): void => {
    const repository = 'https://github.com/verdaccio/verdaccio';
    expect(formatRepository(repository)).toEqual(repository);
  });

  test('should check repository field for object value', (): void => {
    const license = {
      type: 'git',
      url: 'https://github.com/verdaccio/verdaccio',
    };
    expect(formatRepository(license)).toEqual(license.url);
  });

  test('should check repository field for other value', (): void => {
    expect(formatRepository(null)).toBeNull();
    expect(formatRepository({})).toBeNull();
    expect(formatRepository([])).toBeNull();
  });
});

describe('formatDate', (): void => {
  test('should format the date', (): void => {
    const date = 1532211072138;
    expect(formatDate(date)).toEqual('07/21/2018 10:11:12 PM');
  });
});

describe('formatDateDistance', (): void => {
  test.each([
    [-365 * 86400, '1 year ago'],
    [-60 * 86400, '2 months ago'],
    [-86400, '1 day ago'],
    [-3600, '1 hour ago'],
    [-60, '1 minute ago'],
    [-10, '10 seconds ago'],
    [3600, 'in 1 hour'],
  ])('formats a difference of %i seconds', (seconds, expected) => {
    const date = new Date(Date.now() + seconds * 1000);
    expect(formatDateDistance(date)).toBe(expected);
  });

  test('invalid manifest timestamps do not break rendering', () => {
    expect(formatDate('not a date')).toBe('');
    expect(formatDateDistance('not a date')).toBe('');
  });
});

describe('getLastUpdatedPackageTime', (): void => {
  test('should get the last update time', (): void => {
    const lastUpdated = packageMeta._uplinks;
    expect(getLastUpdatedPackageTime(lastUpdated)).toEqual('07/22/2018 10:11:12 PM');
  });

  test('should get the last update time for blank uplink', (): void => {
    const lastUpdated = {};
    expect(getLastUpdatedPackageTime(lastUpdated)).toEqual('');
  });
});

describe('getRecentReleases', (): void => {
  test('should get the recent releases', (): void => {
    const { time } = packageMeta;
    const result = [
      { time: '12/14/2017 3:43:27 PM', version: '2.7.1' },
      { time: '12/05/2017 11:25:06 PM', version: '2.7.0' },
      { time: '11/08/2017 10:47:16 PM', version: '2.6.6' },
    ];
    expect(getRecentReleases(time)).toEqual(result);
    expect(getRecentReleases()).toEqual([]);
  });
});

describe('getUplink', (): void => {
  test('getUplink for npmjs', () => {
    expect(getUplink('npmjs', 'semver')).toEqual('https://www.npmjs.com/package/semver');
  });

  test('getUplink for server1', () => {
    expect(getUplink('server1', 'semver')).toEqual(null);
  });
});

describe('fileSizeSI', (): void => {
  test('fileSizeSI as number 1234567', () => {
    expect(fileSizeSI(1234567)).toEqual('1.2 MB');
  });

  test('fileSizeSI as number 9876', () => {
    expect(fileSizeSI(9876)).toEqual('9.9 kB');
  });

  test('fileSizeSI as number 1000', () => {
    expect(fileSizeSI(1000)).toEqual('1.0 kB');
  });

  test('fileSizeSI as number 123', () => {
    expect(fileSizeSI(123)).toEqual('123 Bytes');
  });

  test('fileSizeSI as number 0', () => {
    expect(fileSizeSI(0)).toEqual('0 Bytes');
  });
});
