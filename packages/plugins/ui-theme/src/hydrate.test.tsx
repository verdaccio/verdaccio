import { act } from '@testing-library/react';
import React from 'react';
import { expect, test, vi } from 'vitest';

import type { WebPageData } from '@verdaccio/types';

import { render } from './entry-server';
import { hydrate } from './hydrate';

const load = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-components', () => ({ preloadPage: load }));

test('hydrates the server DOM until the interactive route is loaded', async () => {
  const page = Promise.withResolvers<void>();
  load.mockReturnValue(page.promise);
  const data = {
    kind: 'home',
    partial: false,
    packages: [{ name: '@scope/example', version: '1.0.0', description: '<unsafe>' }],
  } as WebPageData;
  const { html, state } = render({
    data,
    options: { base: '/prefix/', basename: '/prefix/', title: 'Registry', language: 'es-ES' },
    signal: new AbortController().signal,
  });
  const container = document.createElement('div');
  container.innerHTML = html;
  const element = document.createElement('script');
  element.textContent = JSON.stringify(state);
  const link = container.querySelector('article a');
  expect(link?.getAttribute('href')).toBe('/prefix/-/web/detail/%40scope/example');
  expect(container.querySelector('unsafe')).toBeNull();
  const App = vi.fn((_props: { initialData?: WebPageData }) => <div>Interactive</div>);
  let root: ReturnType<typeof hydrate>;
  await act(async () => {
    root = hydrate(container, element, App);
  });
  expect(container.querySelector('article a')).toBe(link);
  expect(App).not.toHaveBeenCalled();
  await act(async () => page.resolve());
  expect(container.textContent).toBe('Interactive');
  expect(App.mock.calls[0][0]).toEqual({ initialData: data });
  await act(async () => root.unmount());
});

test('renders README as text and declines oversized initial state', () => {
  const context = {
    options: { base: '/' },
    signal: new AbortController().signal,
    data: {
      kind: 'detail',
      name: 'example',
      sidebar: { latest: { version: '1.2.3' } },
      readme: '<script>example()</script>',
    } as WebPageData,
  };
  expect(render(context).html).toContain('&lt;script&gt;example()&lt;/script&gt;');
  expect(
    render({ ...context, data: { ...context.data, readme: 'x'.repeat(524288) } as WebPageData })
      .html
  ).toBe('');
});
