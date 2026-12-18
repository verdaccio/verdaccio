/**
 * @vitest-environment jsdom
 */
import React from 'react';
import { HttpResponse, http } from 'msw';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

import { ManifestsProvider } from '../../providers';
import { mockHomePackages } from '../../../vitest/msw-utils';
import { server } from '../../../vitest/server';
import {
  RouterPath,
  fireEvent,
  renderWithRouter,
  screen,
  waitFor,
} from '../../test/test-react-testing-library';
import Home from '../../sections/Home/Home';

// jsdom has no layout: give rows a height so the list virtualizes instead of rendering every row
vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(600);

/** Mounts the home page with the real private package provider. */
const ComponentHome: React.FC = () => (
  <ManifestsProvider>
    <Home />
  </ManifestsProvider>
);

describe('cached package pagination', () => {
  const options = window.__VERDACCIO_BASENAME_UI_OPTIONS;
  beforeEach(() => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = { ...options, flags: { cachedPackages: true } };
  });
  afterEach(() => {
    window.__VERDACCIO_BASENAME_UI_OPTIONS = options;
    vi.clearAllMocks();
  });

  const fixture = ['@verdaccio/ui-components', '@verdaccio/core', 'jquery'].map((name) => ({
    name,
    version: '1.0.0',
    description: `${name} description`,
    author: { name: 'Sam' },
  }));

  /** Loads the private fixture at the given route and waits until the filter toolbar appears. */
  const renderHome = async (entry = '/') => {
    server.use(mockHomePackages(fixture));
    renderWithRouter(<ComponentHome />, RouterPath.ROOT, [entry]);
    await screen.findByTestId('package-list-toolbar');
  };

  test('loads another page when the last cached row is in view', async () => {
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
    await renderHome();
    await waitFor(() => expect(screen.getAllByTestId('package-origin-cached')).toHaveLength(2));
  });

  test('keeps private rows visible while retrying the first cached page', async () => {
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
    await renderHome();
    const retry = await screen.findByText('cachedPackages.retry-cached');
    expect(screen.getAllByTestId('package-item-list')).toHaveLength(3);
    fireEvent.click(retry);
    await screen.findByText('recovered');
    expect(requests).toBe(2);
  });

  test('retries a failed cached page only on request when the registry appears empty', async () => {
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
    renderWithRouter(<ComponentHome />, RouterPath.ROOT, ['/']);
    const more = await screen.findByTestId('package-list-load-more');
    expect(attempts).toBe(0);
    expect(screen.queryByTestId('help-card')).not.toBeInTheDocument();
    fireEvent.click(more);
    const retry = await screen.findByText('cachedPackages.retry-cached');
    expect(attempts).toBe(1);
    expect(screen.queryByTestId('help-card')).not.toBeInTheDocument();
    fireEvent.click(retry);
    await screen.findByText('found');
    expect(attempts).toBe(2);
  });

  test('loads more cached packages on demand while a filter is active', async () => {
    const cachedUrl = 'http://localhost:9000/-/verdaccio/data/packages/cached';
    /** Creates a single-row response with a selectable continuation for filter tests. */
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
    await renderHome('/?q=jquery');
    await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(2));
    fireEvent.click(screen.getByTestId('package-list-load-more'));
    await waitFor(() => expect(screen.getAllByTestId('package-item-list')).toHaveLength(3));
    expect(screen.queryByTestId('package-list-load-more')).not.toBeInTheDocument();
  });
});
