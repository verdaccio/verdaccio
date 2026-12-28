/**
 * @vitest-environment jsdom
 */
import { renderHook } from '@testing-library/react';
import { afterAll, expect, test, vi } from 'vitest';

const { options, useCachedPackages } = vi.hoisted(() => {
  // the base path is resolved when the module loads, so set the options before importing it
  const options = window.__VERDACCIO_BASENAME_UI_OPTIONS;
  window.__VERDACCIO_BASENAME_UI_OPTIONS = {
    ...options,
    base: 'http://internal.example:4873/registry/',
    basename: '/registry/',
  };
  return { options, useCachedPackages: vi.fn(() => ({ manifests: [], pending: false })) };
});
vi.mock('./useCachedPackages', () => ({ useCachedPackages }));

import { usePackageListing } from '.';

afterAll(() => {
  window.__VERDACCIO_BASENAME_UI_OPTIONS = options;
});

test('requests cached packages from the origin that served the page', () => {
  renderHook(() => usePackageListing({}));

  expect(useCachedPackages).toHaveBeenCalledWith('/registry', expect.any(Number), undefined);
});
