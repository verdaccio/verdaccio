import { afterEach, describe, expect, test, vi } from 'vitest';

import { getLocalRegistryTarballUri } from '../src/getLocalRegistryTarballUri';

describe('getLocalRegistryTarballUri', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  test('should keep the path of a public url without trailing slash', () => {
    vi.stubEnv('VERDACCIO_PUBLIC_URL', 'https://example.com/registry');
    const uri = 'http://fake.verdaccio.org/npm_test/-/npm_test-1.0.0.tgz';
    const requestOptions = {
      host: 'localhost:4873',
      protocol: 'http',
      headers: { host: 'localhost:4873' },
    };
    expect(getLocalRegistryTarballUri(uri, 'npm_test', requestOptions, undefined)).toEqual(
      'https://example.com/registry/npm_test/-/npm_test-1.0.0.tgz'
    );
  });

  test('should return the right tarball uri', () => {
    const uri = 'http://fake.verdaccio.org/npm_test/-/npm_test-1.0.0.tgz';
    const pkgName = 'npm_test';
    const requestOptions = {
      host: 'localhost:4873',
      protocol: 'http',
      headers: {
        host: 'localhost:4873',
      },
    };
    const urlPrefix = '/';
    expect(getLocalRegistryTarballUri(uri, pkgName, requestOptions, urlPrefix)).toEqual(
      'http://localhost:4873/npm_test/-/npm_test-1.0.0.tgz'
    );
  });

  test('should return the right tarball uri with prefix', () => {
    const uri = 'http://fake.verdaccio.org/npm_test/-/npm_test-1.0.0.tgz';
    const pkgName = 'npm_test';
    const requestOptions = {
      host: 'localhost:4873',
      protocol: 'http',
      headers: {
        host: 'localhost:4873',
      },
    };
    const urlPrefix = '/local/';
    expect(getLocalRegistryTarballUri(uri, pkgName, requestOptions, urlPrefix)).toEqual(
      'http://localhost:4873/local/npm_test/-/npm_test-1.0.0.tgz'
    );
  });

  test('should return the right tarball uri without prefix', () => {
    const uri = 'http://fake.verdaccio.org/npm_test/-/npm_test-1.0.0.tgz';
    const pkgName = 'npm_test';
    const requestOptions = {
      host: 'localhost:4873',
      protocol: 'http',
      headers: {
        host: 'localhost:4873',
      },
    };
    expect(getLocalRegistryTarballUri(uri, pkgName, requestOptions, undefined)).toEqual(
      'http://localhost:4873/npm_test/-/npm_test-1.0.0.tgz'
    );
  });
});
