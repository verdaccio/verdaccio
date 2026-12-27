import { afterEach, describe, expect, test } from 'vitest';

import { getApiBasePath, toBrowserUrl } from './configuration';

describe('browser registry URLs', () => {
  const originalOptions = window.__VERDACCIO_BASENAME_UI_OPTIONS;

  afterEach(() => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = originalOptions;
  });

  test('uses the registry path instead of the internal host', () => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = {
      ...originalOptions,
      base: 'http://internal.example:4873/registry',
      basename: '/registry/',
    };
    expect(getApiBasePath()).toBe('/registry');
    expect(toBrowserUrl('http://internal.example:4873/registry/pkg/-/pkg.tgz')).toBe(
      '/registry/pkg/-/pkg.tgz'
    );
    expect(toBrowserUrl('http://internal.example:4873/registry-other/pkg.tgz')).toBe(
      'http://internal.example:4873/registry-other/pkg.tgz'
    );
  });

  test('falls back to the absolute base for configurations without a basename', () => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = {
      ...originalOptions,
      base: 'http://localhost:4873/',
      basename: undefined,
    };
    expect(getApiBasePath()).toBe('http://localhost:4873');
    expect(toBrowserUrl('http://localhost:4873/pkg.tgz')).toBe('http://localhost:4873/pkg.tgz');
  });

  test('uses root-relative URLs for a root registry', () => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = {
      ...originalOptions,
      base: 'http://internal.example:4873/',
      basename: '/',
    };
    expect(getApiBasePath()).toBe('');
    expect(toBrowserUrl('http://internal.example:4873/pkg.tgz')).toBe('/pkg.tgz');
  });
});
