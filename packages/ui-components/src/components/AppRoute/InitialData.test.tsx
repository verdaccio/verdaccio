import React from 'react';
import { Link } from 'react-router';
import { afterEach, expect, test, vi } from 'vitest';

import type { WebPageData } from '@verdaccio/types';

import { useManifests, useVersion } from '../../providers';
import API from '../../store/api';
import { clearAuth, saveAuth } from '../../store/storage';
import {
  MemoryRouter,
  cleanup,
  fireEvent,
  renderWith,
  screen,
  waitFor,
} from '../../test/test-react-testing-library';
import AppRoute from './AppRoute';

vi.mock('../../store/api', () => ({
  default: { request: vi.fn().mockResolvedValue([{ name: 'fetched' }]) },
}));
vi.mock('../../pages/Front', () => ({
  default: () => <Link to="/?q=initial">{useManifests().manifests?.[0]?.name}</Link>,
}));
vi.mock('../../pages/Version', () => ({
  default: () => {
    const { readMe, packageMeta } = useVersion();
    return (
      <div>
        {packageMeta?.latest?.name} {readMe}
      </div>
    );
  },
}));

afterEach(() => {
  cleanup();
  clearAuth();
  vi.clearAllMocks();
});

const home = { kind: 'home', partial: false, packages: [{ name: 'initial' }] } as WebPageData;

function show(data: WebPageData, path = '/') {
  renderWith(
    <MemoryRouter initialEntries={[path]}>
      <AppRoute initialData={data} />
    </MemoryRouter>
  );
}

test('reuses the initial anonymous list without requesting it again', async () => {
  show(home);
  const item = await screen.findByText('initial');
  fireEvent.click(item);
  expect(await screen.findByText('initial')).toBeInTheDocument();
  expect(API.request).not.toHaveBeenCalled();
});

test('reuses the sidebar and README for a scoped version', async () => {
  show(
    {
      kind: 'detail',
      name: '@scope/example',
      version: '1.0.0+build',
      sidebar: { latest: { name: '@scope/example' } },
      readme: 'initial',
    } as WebPageData,
    '/-/web/detail/@scope/example/v/1.0.0%2Bbuild'
  );
  await waitFor(() => screen.getByText('@scope/example initial'));
  expect(API.request).not.toHaveBeenCalled();
});

test('fetches all packages if the server returned a partial list', async () => {
  show({ ...home, partial: true } as WebPageData);
  await waitFor(() => screen.getByText('fetched'));
  expect(API.request).toHaveBeenCalledOnce();
});

test('loads data again when the browser has a session', async () => {
  saveAuth(
    'user',
    ['header', btoa(JSON.stringify({ exp: Date.now() / 1000 + 300 })), 'signature'].join('.')
  );
  show(home);
  await waitFor(() => screen.getByText('fetched'));
  expect(API.request).toHaveBeenCalledOnce();
});
