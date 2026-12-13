import { HttpResponse, delay, http } from 'msw';
import React from 'react';
import { SWRConfig, useSWRConfig } from 'swr';
import { afterEach, describe, expect, test } from 'vitest';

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
import { AuthContext } from '../AuthProvider';
import ManifestsProvider, { CACHED_PAGE_SIZE, useManifests } from './ManifestsProvider';

const PACKAGES_URL = 'http://localhost:9000/-/verdaccio/data/packages';
const CACHED_URL = 'http://localhost:9000/-/verdaccio/data/packages/cached';

const pkg = (name: string, origin: 'private' | 'cached') => ({ name, version: '1.0.0', origin });

function PagedComponent() {
  const { isLoading, isLoadingMore, loadMore, manifests } = useManifests();
  return isLoading ? (
    <div>{'loading ...'}</div>
  ) : (
    <div>
      <button disabled={isLoadingMore} onClick={() => loadMore?.()} type="button">
        {'more'}
      </button>
      <div>{`total:${manifests?.length}`}</div>
      <div>{`cached:${manifests?.filter((m) => m.origin === 'cached').length}`}</div>
    </div>
  );
}

function CustomComponent() {
  const { isError, isLoading, manifests } = useManifests();
  const { mutate } = useSWRConfig();

  return isLoading ? (
    <div>{'loading ...'}</div>
  ) : (
    <div>
      <button onClick={() => mutate(() => true)} type="button">
        {'revalidate'}
      </button>
      <div>{isError ? 'has-error' : 'no-error'}</div>
      {'packages:'}
      {manifests?.length}
    </div>
  );
}

describe('<ManifestsProvider />', () => {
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
      server.use(
        http.get(PACKAGES_URL, () => HttpResponse.json([])),
        http.get(CACHED_URL, async () => {
          await delay(200);
          return HttpResponse.json({ packages: [pkg('cached-a', 'cached')], next: null });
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

      // the private list has answered, the cached one has not: still loading, not an empty registry
      await act(async () => new Promise((resolve) => setTimeout(resolve, 50)));
      expect(screen.getByText('loading ...')).toBeInTheDocument();
      await waitFor(() => screen.getByText('total:1'));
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
              <PagedComponent />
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
        await new Promise((resolve) => setTimeout(resolve, 200));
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

  test('should load data from the provider', async () => {
    await act(async () =>
      renderWithRouter(
        <ManifestsProvider>
          <CustomComponent />
        </ManifestsProvider>,
        RouterPath.ROOT,
        [RouterPath.ROOT]
      )
    );

    await waitFor(() => screen.getByText(400, { exact: false }));
  });

  test('should flag an error when the backend fails with nothing cached', async () => {
    server.use(http.get(PACKAGES_URL, () => HttpResponse.error()));

    await act(async () =>
      renderWithRouter(
        <ManifestsProvider>
          <CustomComponent />
        </ManifestsProvider>,
        RouterPath.ROOT,
        [RouterPath.ROOT]
      )
    );

    await waitFor(() => screen.getByText('has-error'));
  });

  test('should keep the cached list when a revalidation fails', async () => {
    await act(async () =>
      renderWithRouter(
        <ManifestsProvider>
          <CustomComponent />
        </ManifestsProvider>,
        RouterPath.ROOT,
        [RouterPath.ROOT]
      )
    );
    await waitFor(() => screen.getByText(400, { exact: false }));

    server.use(http.get(PACKAGES_URL, () => HttpResponse.error()));
    fireEvent.click(screen.getByText('revalidate'));
    // let the failed refetch settle
    await act(async () => new Promise((resolve) => setTimeout(resolve, 300)));

    expect(screen.getByText('no-error')).toBeInTheDocument();
    expect(screen.getByText(400, { exact: false })).toBeInTheDocument();
  });

  test('polls while the registry is empty and stops once a package arrives', async () => {
    let requests = 0;
    server.use(
      http.get(PACKAGES_URL, () => {
        requests += 1;
        return HttpResponse.json(requests < 2 ? [] : [{ name: 'verdaccio' }]);
      })
    );
    renderWithRouter(
      <ManifestsProvider emptyRefreshMs={50}>
        <CustomComponent />
      </ManifestsProvider>,
      RouterPath.ROOT,
      ['/']
    );
    // SWR dedupes revalidations for 2s, so the second request lands after that window
    await waitFor(() => expect(screen.getByText('packages:1')).toBeInTheDocument(), {
      timeout: 5000,
    });
    const requestsWhenFound = requests;
    await new Promise((resolve) => setTimeout(resolve, 300));
    expect(requests).toBe(requestsWhenFound);
  }, 10_000);
});
