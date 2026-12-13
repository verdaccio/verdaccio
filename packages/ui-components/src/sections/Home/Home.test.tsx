/**
 * @vitest-environment jsdom
 */
import React from 'react';
import { useLocation } from 'react-router';
import { HttpResponse, http } from 'msw';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { ManifestsProvider } from '../../providers';
import { mockHomePackages } from '../../../vitest/msw-utils';
import { server } from '../../../vitest/server';
import {
  RouterPath,
  act,
  fireEvent,
  renderWithRouter,
  screen,
  waitFor,
} from '../../test/test-react-testing-library';
import Home from './Home';

// jsdom has no layout: give rows a height so the list virtualizes instead of rendering every row
vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(600);

const ComponentHome: React.FC = () => (
  <ManifestsProvider>
    <Home />
  </ManifestsProvider>
);

describe('Home', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  test('should render titles', async () => {
    await act(async () => {
      renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/']);
    });
    await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(5));
  });

  test('should render loading', async () => {
    await act(async () => {
      renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/']);
    });
    await waitFor(() => expect(screen.getByTestId('package-list-skeleton')).toBeInTheDocument());
  });

  test('should render an error state when the packages endpoint is unreachable', async () => {
    // a network failure rejects without an HTTP code; the home page used to
    // render the empty-registry onboarding panel in that case
    const { server } = await import('../../../vitest/server');
    const { http, HttpResponse } = await import('msw');
    server.use(
      http.get('http://localhost:9000/-/verdaccio/data/packages', () => HttpResponse.error())
    );

    await act(async () => {
      renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/']);
    });
    await waitFor(() => expect(screen.getByTestId('generic-error')).toBeInTheDocument());
    expect(screen.queryByTestId('home-page-container')).not.toBeInTheDocument();
  });

  describe('filter toolbar', () => {
    const fixture = ['@verdaccio/ui-components', '@verdaccio/core', 'jquery'].map((name) => ({
      name,
      version: '1.0.0',
      description: `${name} description`,
      author: { name: 'Sam' },
    }));

    const LocationSearch: React.FC = () => {
      const { search } = useLocation();
      return <span data-testid="location-search">{search}</span>;
    };

    const renderHome = async (entry = '/') => {
      server.use(mockHomePackages(fixture));
      await act(async () => {
        renderWithRouter(
          <>
            <ComponentHome />
            <LocationSearch />
          </>,
          RouterPath.ROOT,
          [entry]
        );
      });
      await waitFor(() => expect(screen.getByTestId('package-list-toolbar')).toBeInTheDocument());
    };

    test('narrows the list and keeps the filter in the url', async () => {
      await renderHome();
      fireEvent.change(screen.getByTestId('package-list-filter'), {
        target: { value: 'verdaccio' },
      });
      await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(2));
      expect(screen.getByTestId('location-search').textContent).toBe('?q=verdaccio');
      expect(screen.getByTestId('package-list-count').textContent).toBe('packageList.count');
    });

    test('restores the filter from the url', async () => {
      await renderHome('/?q=jquery');
      await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(1));
      expect(screen.getByTestId('package-list-filter')).toHaveValue('jquery');
    });

    test('hides the toolbar while the registry holds a single package', async () => {
      server.use(mockHomePackages(fixture.slice(0, 1)));
      await act(async () => {
        renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/']);
      });
      await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(1));
      expect(screen.queryByTestId('package-list-toolbar')).not.toBeInTheDocument();
    });

    test('hides the toolbar and ignores ?q= when showPackageListToolbar is false', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { showPackageListToolbar: false };
      server.use(mockHomePackages(fixture));
      await act(async () => {
        renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/?q=jquery']);
      });
      await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(3));
      expect(screen.queryByTestId('package-list-toolbar')).not.toBeInTheDocument();
      window.__VERDACCIO_BASENAME_UI_OPTIONS = {};
    });

    test('shows a no-match message instead of the onboarding help', async () => {
      await renderHome('/?q=nothing-matches');
      expect(screen.getByTestId('package-list-no-match')).toBeInTheDocument();
      expect(screen.queryByTestId('help-card')).not.toBeInTheDocument();
    });

    test('loads another page when the last cached row is in view', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { flags: { cachedPackages: true } };
      server.use(
        http.get('http://localhost:9000/-/verdaccio/data/packages/cached', ({ request }) => {
          const after = new URL(request.url).searchParams.get('after');
          const name = after ? 'last' : 'first';
          return HttpResponse.json({
            packages: [{ name, version: '1.0.0', author: { name: 'Sam' }, origin: 'cached' }],
            next: after ? null : name,
          });
        })
      );
      try {
        await renderHome();
        await waitFor(() => expect(screen.getAllByTestId('package-origin-cached')).toHaveLength(2));
      } finally {
        window.__VERDACCIO_BASENAME_UI_OPTIONS = {};
      }
    });

    test('keeps private rows visible while retrying the first cached page', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { flags: { cachedPackages: true } };
      let requests = 0;
      server.use(
        http.get('http://localhost:9000/-/verdaccio/data/packages/cached', () => {
          if (++requests === 1) {
            return HttpResponse.error();
          }
          return HttpResponse.json({
            packages: [{ name: 'recovered', version: '1.0.0', author: {}, origin: 'cached' }],
            next: null,
          });
        })
      );
      try {
        await renderHome();
        const retry = await screen.findByText('packageList.retry-cached');
        expect(screen.getAllByTestId('package-item-list')).toHaveLength(3);
        fireEvent.click(retry);
        await screen.findByText('recovered');
        expect(requests).toBe(2);
      } finally {
        window.__VERDACCIO_BASENAME_UI_OPTIONS = {};
      }
    });

    test('retries a failed cached page only on request when the registry appears empty', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { flags: { cachedPackages: true } };
      let attempts = 0;
      server.use(
        mockHomePackages([]),
        http.get('http://localhost:9000/-/verdaccio/data/packages/cached', ({ request }) => {
          if (!new URL(request.url).searchParams.has('after')) {
            return HttpResponse.json({ packages: [], next: 'cursor' });
          }
          if (++attempts === 1) {
            return HttpResponse.error();
          }
          return HttpResponse.json({
            packages: [{ name: 'found', version: '1.0.0', author: {}, origin: 'cached' }],
            next: null,
          });
        })
      );
      try {
        renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/']);
        const more = await screen.findByTestId('package-list-load-more');
        expect(attempts).toBe(0);
        expect(screen.queryByTestId('help-card')).not.toBeInTheDocument();
        fireEvent.click(more);
        const retry = await screen.findByText('packageList.retry-cached');
        expect(attempts).toBe(1);
        expect(screen.queryByTestId('help-card')).not.toBeInTheDocument();
        fireEvent.click(retry);
        await screen.findByText('found');
        expect(attempts).toBe(2);
      } finally {
        window.__VERDACCIO_BASENAME_UI_OPTIONS = {};
      }
    });

    test('loads more cached packages on demand while a filter is active', async () => {
      window.__VERDACCIO_BASENAME_UI_OPTIONS = { flags: { cachedPackages: true } };
      const cachedUrl = 'http://localhost:9000/-/verdaccio/data/packages/cached';
      const cachedPage = (name: string, next: string | null) =>
        HttpResponse.json({
          packages: [{ name, version: '1.0.0', author: { name: 'Sam' }, origin: 'cached' }],
          next,
        });
      server.use(
        http.get(cachedUrl, ({ request }) =>
          new URL(request.url).searchParams.get('after')
            ? cachedPage('jquery-ui', null)
            : cachedPage('jquery-plugin', 'jquery-plugin')
        )
      );
      try {
        await renderHome('/?q=jquery');
        await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(2));
        fireEvent.click(screen.getByTestId('package-list-load-more'));
        await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(3));
        expect(screen.queryByTestId('package-list-load-more')).not.toBeInTheDocument();
      } finally {
        window.__VERDACCIO_BASENAME_UI_OPTIONS = {};
      }
    });
  });
});
