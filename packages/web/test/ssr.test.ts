import express from 'express';
import { JSDOM } from 'jsdom';
import supertest from 'supertest';
import { describe, expect, test, vi } from 'vitest';

import { generatePackageMetadata } from '@verdaccio/test-helper';
import type { ThemeRenderContext, ThemeRenderer } from '@verdaccio/types';

import web from '../src';

const plugin = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: plugin }));

const payload = '</script><script>unexpected()</script>';
const manifest = generatePackageMetadata('@scope/example', '1.2.3', {
  latest: '1.2.3',
  beta: '1.0.0',
});
const pkg = manifest.versions['1.2.3'];
pkg.description = payload;
pkg.readme = 'current';
manifest.versions['1.0.0'] = { ...pkg, version: '1.0.0', readme: payload };

async function setup(ssr?: boolean, legacy = false) {
  const render = vi.fn<ThemeRenderer>(({ data }: ThemeRenderContext) => ({
    html: '<main>Rendered</main>',
    styles: '<style>main{display:block}</style>',
    state: data,
  }));
  plugin.mockReturnValue({
    staticPath: import.meta.dirname,
    manifest: { 'main.js': '-/static/main.js' },
    manifestFiles: { js: ['main.js'] },
    render: legacy ? undefined : render,
  });
  const auth = {
    webUIJWTmiddleware: () => (_req, _res, next) => next(),
    allow_access: vi.fn(({ packageName }, user, done) =>
      done(null, !user.name && packageName !== 'secret')
    ),
  };
  const storage = {
    getLocalDatabase: vi.fn(async () => [pkg, { ...pkg, name: 'secret' }]),
    getPackageByOptions: vi.fn(async () => structuredClone(manifest)),
  };
  const config = { web: { experimental_ssr: ssr, html_cache: true }, url_prefix: '/registry/' };
  const app = express();
  const logger = { info: vi.fn(), warn: vi.fn() };
  app.use('/registry', await web(config, auth, storage, logger));
  const get = (path: string) =>
    supertest(app)
      .get('/registry' + path)
      .set('Host', 'example.org');
  return { get, storage, render, auth, logger };
}

describe('optional web rendering', () => {
  test('warns once at startup when experimental SSR is requested', async () => {
    const { get, logger } = await setup(true);
    expect(logger.warn).toHaveBeenCalledWith(
      expect.stringMatching(/web\.experimental_ssr.*is experimental/i)
    );
    await get('/').expect(200);
    await get('/-/web/detail/@scope/example').expect(200);
    expect(logger.warn).toHaveBeenCalledOnce();
  });

  test.each([undefined, false])('does not warn when experimental_ssr=%s', async (value) => {
    const { logger } = await setup(value);
    expect(logger.warn).not.toHaveBeenCalled();
  });

  test.each([
    [undefined, false],
    [false, false],
    [true, true],
  ])('experimental_ssr=%s legacy=%s skips data loading', async (ssr, legacy) => {
    const { get, storage, render } = await setup(ssr, legacy);
    expect((await get('/').expect(200)).text).toContain('<div id="root"></div>');
    expect(storage.getLocalDatabase).not.toHaveBeenCalled();
    expect(render).not.toHaveBeenCalled();
  });

  test('filters home by ACL, limits the initial list and keeps SSR outside the HTML cache', async () => {
    const { get, storage, render } = await setup(true);
    await get('/-/web/login').expect(200);
    const home = await get('/').expect(200).expect('Cache-Control', 'private, no-store');
    expect(home.text).not.toContain('secret');
    expect(home.text).toContain('<main>Rendered</main>');
    expect(home.text).toContain('<style>main{display:block}</style>');
    expect(home.text).toContain('http://example.org/registry/-/static/main.js');
    expect(render.mock.calls[0][0].data).toMatchObject({
      kind: 'home',
      partial: false,
      packages: [{ name: pkg.name }],
    });
    storage.getLocalDatabase.mockResolvedValueOnce(
      Array.from({ length: 30 }, (_, i) => ({ ...pkg, name: 'pkg-' + i }))
    );
    await get('/').expect(200);
    expect(render.mock.calls[1][0].data).toMatchObject({ partial: true, packages: { length: 20 } });
    expect((await get('/-/web/login')).text).not.toContain('verdaccio-state');
  });

  test('resolves scoped names and tags with one anonymous lookup and escapes embedded data', async () => {
    const { get, storage, render } = await setup(true);
    const response = await get('/-/web/detail/@scope/example/v/beta')
      .set('Cookie', 'session=private')
      .expect(200);
    expect(storage.getPackageByOptions).toHaveBeenCalledTimes(1);
    expect(storage.getPackageByOptions).toHaveBeenCalledWith(
      expect.objectContaining({ name: pkg.name })
    );
    expect(JSON.stringify(storage.getPackageByOptions.mock.calls)).not.toContain('session=private');
    expect(render.mock.calls[0][0].options.basename).toBe('/registry/');
    expect(response.text).not.toContain(payload);
    const { document } = new JSDOM(response.text).window;
    const state = JSON.parse(document.getElementById('verdaccio-state')!.textContent!);
    expect(state).toMatchObject({
      kind: 'detail',
      name: pkg.name,
      version: 'beta',
      readme: payload,
      sidebar: { latest: { version: '1.0.0' } },
    });
    const latest = await get('/-/web/detail/@scope/example').expect(200);
    expect(latest.text).toContain('current');
    expect(render.mock.calls[1][0].data).toMatchObject({ readme: 'current' });
  });

  test('skips private, malformed, filtered, authenticated and non-package routes', async () => {
    const { get, storage, render } = await setup(true);
    for (const path of [
      '/-/web/detail/secret',
      '/-/web/detail/wrong/scope',
      '/-/web/login',
      '/-/web/stage',
      '/?q=example',
    ]) {
      const response = await get(path).expect(200);
      expect(response.text).not.toContain('verdaccio-state');
    }
    await get('/').set('Authorization', 'Bearer ignored').expect(200);
    expect(storage.getPackageByOptions).not.toHaveBeenCalled();
    expect(storage.getLocalDatabase).not.toHaveBeenCalled();
    expect(render).not.toHaveBeenCalled();
  });

  test('falls back to the SPA on a missing version, storage or theme error', async () => {
    const { get, storage, render } = await setup(true);
    await get('/-/web/detail/@scope/example/v/missing').expect(200);
    expect(render).not.toHaveBeenCalled();
    storage.getLocalDatabase.mockRejectedValueOnce(new Error('unavailable'));
    expect((await get('/')).text).toContain('<div id="root"></div>');
    render.mockImplementationOnce(() => {
      throw new Error('theme failed');
    });
    expect((await get('/')).text).toContain('<div id="root"></div>');
  });

  test('aborts a stalled theme and sends the SPA', async () => {
    const { get, render } = await setup(true);
    render.mockImplementationOnce(() => new Promise<never>(() => {}));
    expect((await get('/').expect(200)).text).toContain('<div id="root"></div>');
    expect(render.mock.calls[0][0].signal.aborted).toBe(true);
  }, 6000);
});
