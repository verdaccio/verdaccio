import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { useTarballDownload } from './use-data-mutation';

const requestMock = vi.fn();
vi.mock('../store/api', () => ({
  default: {
    request: (...args: unknown[]) => requestMock(...args),
  },
}));

describe('useTarballDownload', () => {
  const originalOptions = window.__VERDACCIO_BASENAME_UI_OPTIONS;

  beforeEach(() => {
    requestMock.mockReset();
    requestMock.mockResolvedValue(new Blob(['tgz']));
    window.__VERDACCIO_BASENAME_UI_OPTIONS = {
      ...originalOptions,
      base: 'http://internal.example:4873/registry/',
      basename: '/registry/',
    };
  });

  afterEach(() => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = originalOptions;
  });

  it('fetches registry tarballs from the page origin', async () => {
    const { result } = renderHook(() => useTarballDownload());
    await act(async () => {
      await result.current.download({
        link: 'http://internal.example:4873/registry/pkg/-/pkg-1.0.0.tgz',
      });
    });

    const [url, method] = requestMock.mock.calls[0];
    expect(url).toBe('/registry/pkg/-/pkg-1.0.0.tgz');
    expect(method).toBe('GET');
  });

  it('preserves tarball URLs outside the registry', async () => {
    const { result } = renderHook(() => useTarballDownload());
    await act(async () => {
      await result.current.download({ link: 'https://cdn.example/pkg.tgz' });
    });

    expect(requestMock.mock.calls[0][0]).toBe('https://cdn.example/pkg.tgz');
  });

  it("must not send credentials: 'include' (registry serves ACAO '*', which the browser rejects for credentialed cross-origin requests)", async () => {
    const { result } = renderHook(() => useTarballDownload());
    await act(async () => {
      await result.current.download({ link: 'http://localhost:8000/pkg/-/pkg-1.0.0.tgz' });
    });

    const options = requestMock.mock.calls[0][2] ?? {};
    expect(options.credentials).not.toBe('include');
  });
});
