import { HttpResponse, http } from 'msw';
import React from 'react';
import { SWRConfig } from 'swr';
import type * as SwrInfinite from 'swr/infinite';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { server } from '../../../vitest/server';
import {
  RouterPath,
  act,
  cleanup,
  fireEvent,
  renderWithRouter,
  screen,
  waitFor,
} from '../../test/test-react-testing-library';
import { AuthContext } from '../../providers/AuthProvider';
import { ManifestsProvider, useManifests } from '../../providers/ManifestsProvider';
import { CACHED_PAGE_SIZE, useCachedPackages } from './useCachedPackages';

// records the polling interval the hook asks for on each render
const refreshIntervals = vi.hoisted(() => [] as (number | undefined)[]);
vi.mock('swr/infinite', async (importOriginal) => {
  const swr = await importOriginal<typeof SwrInfinite>();
  return {
    ...swr,
    default: ((getKey, fetcher, config) => {
      refreshIntervals.push(config?.refreshInterval as number | undefined);
      return swr.default(getKey, fetcher, config);
    }) as typeof swr.default,
  };
});

const PACKAGES_URL = 'http://localhost:9000/-/verdaccio/data/packages';
const CACHED_URL = 'http://localhost:9000/-/verdaccio/data/packages/cached';

/** Builds a minimal API row with a known package origin. */
const pkg = (name: string, origin: 'private' | 'cached') => ({ name, version: '1.0.0', origin });

/** Exposes loading state, row counts and a manual page request without depending on scroll position. */
function PagedComponent({ emptyRefreshMs = 10000 }: { emptyRefreshMs?: number }) {
  const local = useManifests();
  const { manifests, pagination, pending } = useCachedPackages(
    'http://localhost:9000',
    emptyRefreshMs,
    local.manifests
  );
  return local.isLoading || pending ? (
    <div>{'loading ...'}</div>
  ) : (
    <div>
      <button disabled={pagination?.loading} onClick={pagination?.loadMore} type="button">
        {'more'}
      </button>
      <div>{`total:${manifests?.length}`}</div>
      <div>{`cached:${manifests?.filter((m) => m.origin === 'cached').length}`}</div>
    </div>
  );
}

/** Tells the private list apart from the cached one while both show the same loading row. */
function PrivateState() {
  return <div>{useManifests().isLoading ? 'private:loading' : 'private:ready'}</div>;
}

describe('useCachedPackages', () => {
  afterEach(() => {
    cleanup();
  });

  describe('with flags.cachedPackages', () => {
    const options = window.__VERDACCIO_BASENAME_UI_OPTIONS;

    afterEach(() => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = options;
    });

    test('should append cached packages page by page after the private ones', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
      const total = 60;
      server.use(
        http.get(PACKAGES_URL, () => HttpResponse.json([pkg('a', 'private'), pkg('b', 'private')])),
        http.get(CACHED_URL, ({ request }) => {
          const params = new URL(request.url).searchParams;
          const after = params.get('after');
          const limit = Number(params.get('limit'));
          const names = Array.from(
            { length: total },
            (_, i) => `cached-${String(i).padStart(2, '0')}`
          );
          const start = after ? names.indexOf(after) + 1 : 0;
          const page = names.slice(start, start + limit);
          return HttpResponse.json({
            packages: page.map((name) => pkg(name, 'cached')),
            next: start + limit < total ? page[page.length - 1] : null,
          });
        })
      );

      await act(async () =>
        renderWithRouter(
          <ManifestsProvider>
            <PagedComponent />
          </ManifestsProvider>,
          RouterPath.ROOT,
          [RouterPath.ROOT]
        )
      );

      await waitFor(() => screen.getByText(`total:${2 + CACHED_PAGE_SIZE}`));
      fireEvent.click(screen.getByText('more'));
      await waitFor(() => screen.getByText(`total:${2 + total}`));
      expect(screen.getByText(`cached:${total}`)).toBeInTheDocument();
    });

    test('discards cached pages when the same user starts a new session', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
      let requests = 0;
      server.use(
        http.get(PACKAGES_URL, () => HttpResponse.json([])),
        http.get(CACHED_URL, () => {
          requests += 1;
          return HttpResponse.json({
            packages: requests === 1 ? [pkg('restricted', 'cached')] : [],
            next: null,
          });
        })
      );

      /** Renders the same username with a replacement credential to verify session isolation. */
      const session = (token: string) => (
        <AuthContext value={{ userState: { username: 'alice', token } }}>
          <ManifestsProvider>
            <PagedComponent />
          </ManifestsProvider>
        </AuthContext>
      );
      const { rerender } = renderWithRouter(session('first'), RouterPath.ROOT, [RouterPath.ROOT]);
      await screen.findByText('cached:1');
      rerender(session('second'));
      expect(screen.queryByText('cached:1')).not.toBeInTheDocument();
      await screen.findByText('cached:0');
      expect(requests).toBe(2);
    });

    test('should keep loading while the private list is empty and the cached one is pending', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
      let release = () => {};
      const held = new Promise<void>((resolve) => {
        release = resolve;
      });
      server.use(
        http.get(PACKAGES_URL, () => HttpResponse.json([])),
        http.get(CACHED_URL, async () => {
          await held;
          return HttpResponse.json({ packages: [pkg('cached-a', 'cached')], next: null });
        })
      );

      await act(async () =>
        renderWithRouter(
          <ManifestsProvider>
            <>
              <PrivateState />
              <PagedComponent />
            </>
          </ManifestsProvider>,
          RouterPath.ROOT,
          [RouterPath.ROOT]
        )
      );

      // the private list has answered, the cached one is held: still loading, not an empty registry
      await screen.findByText('private:ready');
      expect(screen.getByText('loading ...')).toBeInTheDocument();
      release();
      await screen.findByText('total:1');
    });

    test('lists a package once, as private, when a loaded cached page still holds it', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
      server.use(
        http.get(PACKAGES_URL, () => HttpResponse.json([pkg('foo', 'private')])),
        http.get(CACHED_URL, () =>
          HttpResponse.json({ packages: [pkg('bar', 'cached'), pkg('foo', 'cached')], next: null })
        )
      );

      await act(async () =>
        renderWithRouter(
          <ManifestsProvider>
            <PagedComponent />
          </ManifestsProvider>,
          RouterPath.ROOT,
          [RouterPath.ROOT]
        )
      );

      await screen.findByText('cached:1');
      expect(screen.getByText('total:2')).toBeInTheDocument();
    });

    test('keeps empty cached pages navigable without scanning the rest automatically', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
      server.use(
        http.get(PACKAGES_URL, () => HttpResponse.json([])),
        http.get(CACHED_URL, ({ request }) => {
          const after = new URL(request.url).searchParams.get('after');
          return HttpResponse.json(
            after === 'hidden-b'
              ? { packages: [pkg('cached-c', 'cached')], next: null }
              : { packages: [], next: after ? 'hidden-b' : 'hidden-a' }
          );
        })
      );

      await act(async () =>
        renderWithRouter(
          <ManifestsProvider>
            <PagedComponent />
          </ManifestsProvider>,
          RouterPath.ROOT,
          [RouterPath.ROOT]
        )
      );

      await screen.findByText('total:0');
      fireEvent.click(screen.getByText('more'));
      await waitFor(() => expect(screen.getByText('more')).toBeEnabled());
      fireEvent.click(screen.getByText('more'));
      await screen.findByText('cached:1');
    });

    test.each([1, 2])(
      'polls only when the empty index fits in a single page (%i pages)',
      async (pageCount) => {
        window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
        let requests = 0;
        refreshIntervals.length = 0;
        server.use(
          http.get(PACKAGES_URL, () =>
            HttpResponse.json(pageCount === 1 ? [pkg('a', 'private')] : [])
          ),
          http.get(CACHED_URL, ({ request }) => {
            requests += 1;
            if (pageCount === 2 && !new URL(request.url).searchParams.has('after')) {
              return HttpResponse.json({ packages: [], next: 'cursor' });
            }
            return HttpResponse.json({
              packages: requests === 1 || pageCount === 2 ? [] : [pkg('cached-a', 'cached')],
              next: null,
            });
          })
        );

        renderWithRouter(
          <SWRConfig value={{ dedupingInterval: 0 }}>
            <ManifestsProvider emptyRefreshMs={50}>
              <PagedComponent emptyRefreshMs={50} />
            </ManifestsProvider>
          </SWRConfig>,
          RouterPath.ROOT,
          [RouterPath.ROOT]
        );

        if (pageCount === 2) {
          await screen.findByText('total:0');
          fireEvent.click(screen.getByText('more'));
          await waitFor(() => expect(requests).toBe(2));
        } else {
          await screen.findByText('cached:1');
        }
        // polling is off again, and with two pages it never started
        await waitFor(() => expect(refreshIntervals.at(-1)).toBe(0));
        expect(refreshIntervals.includes(50)).toBe(pageCount === 1);
        expect(requests).toBe(2);
      }
    );

    test('should not request cached packages when the flag is off', async () => {
      let cachedRequests = 0;
      server.use(
        http.get(CACHED_URL, () => {
          cachedRequests++;
          return HttpResponse.json({ packages: [], next: null });
        })
      );

      await act(async () =>
        renderWithRouter(
          <ManifestsProvider>
            <PagedComponent />
          </ManifestsProvider>,
          RouterPath.ROOT,
          [RouterPath.ROOT]
        )
      );

      await waitFor(() => screen.getByText('cached:0'));
      expect(cachedRequests).toBe(0);
    });
  });
});
