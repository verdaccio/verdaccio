import { HttpResponse, http } from 'msw';
import React from 'react';
import { useSWRConfig } from 'swr';
import { afterEach, describe, expect, test } from 'vitest';

import { mockSidebar } from '../../../vitest/msw-utils';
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
import { VersionProvider } from '../../providers/VersionProvider';
import Version from './Version';

const README_URL = 'http://localhost:9000/-/verdaccio/data/package/readme/jquery';

const RetryReadme: React.FC = () => {
  const { mutate } = useSWRConfig();
  return (
    <button onClick={() => mutate((key) => String(key).includes('/readme/'))} type="button">
      {'retry readme'}
    </button>
  );
};

describe('<Version /> page', () => {
  afterEach(() => {
    cleanup();
  });

  test('should render the layout when the manifest loads', async () => {
    await act(async () =>
      renderWithRouter(
        <VersionProvider>
          <Version />
        </VersionProvider>,
        RouterPath.PACKAGE_VERSION,
        ['/-/web/detail/jquery/v/1.5.1']
      )
    );
    await waitFor(() => {
      expect(screen.queryByTestId('generic-error')).not.toBeInTheDocument();
    });
  });

  test('should render the version skeleton while the manifest loads', async () => {
    renderWithRouter(
      <VersionProvider>
        <Version />
      </VersionProvider>,
      RouterPath.PACKAGE_VERSION,
      ['/-/web/detail/jquery/v/1.5.1']
    );
    expect(screen.getByTestId('version-skeleton')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByTestId('version-skeleton')).not.toBeInTheDocument());
  });

  test('should render a generic error instead of a blank page when the sidebar request fails', async () => {
    server.use(mockSidebar('jquery', undefined, 500));

    await act(async () =>
      renderWithRouter(
        <VersionProvider>
          <Version />
        </VersionProvider>,
        RouterPath.PACKAGE_VERSION,
        ['/-/web/detail/jquery/v/1.5.1']
      )
    );

    await waitFor(() => {
      expect(screen.getByTestId('generic-error')).toBeInTheDocument();
    });
  });

  test('should only show the readme as loading while it is late', async () => {
    const readme = Promise.withResolvers<void>();
    server.use(
      http.get(README_URL, async () => {
        await readme.promise;
        return HttpResponse.text('# late');
      })
    );
    renderWithRouter(
      <VersionProvider>
        <Version />
      </VersionProvider>,
      RouterPath.PACKAGE,
      ['/-/web/detail/jquery']
    );

    expect(await screen.findByTestId('installList')).toBeInTheDocument();
    expect(screen.getByRole('status', { name: 'loading' })).toContainElement(
      screen.getByTestId('readme-skeleton')
    );

    readme.resolve();
    expect(await screen.findByTestId('readme')).toHaveTextContent('late');
    expect(screen.queryByTestId('readme-skeleton')).not.toBeInTheDocument();
  });

  test('should keep an open manifest while a failed readme is requested again', async () => {
    server.use(http.get(README_URL, () => new HttpResponse(null, { status: 503 }), { once: true }));
    renderWithRouter(
      <VersionProvider>
        <Version />
        <RetryReadme />
      </VersionProvider>,
      RouterPath.PACKAGE,
      ['/-/web/detail/jquery']
    );
    fireEvent.click(await screen.findByTestId('raw-btn'));
    expect(await screen.findByTestId('rawViewer--dialog')).toBeInTheDocument();
    expect(screen.queryByTestId('readme')).not.toBeInTheDocument();

    fireEvent.click(screen.getByText('retry readme'));

    expect(await screen.findByTestId('readme')).toBeInTheDocument();
    expect(screen.getByTestId('rawViewer--dialog')).toBeInTheDocument();
  });
});
