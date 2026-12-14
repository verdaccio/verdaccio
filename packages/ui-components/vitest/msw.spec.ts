import { HttpResponse, http } from 'msw';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';

import API, { CustomError } from '../src/store/api';
import { server } from './server';

const endpoint = 'http://localhost:9000/-/verdaccio/msw-test';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('UI request mocking', () => {
  it('intercepts JSON requests and preserves headers and response cookies', async () => {
    server.use(
      http.post(endpoint, async ({ request }) => {
        expect(request.headers.get('x-client')).toBe('verdaccio-ui');
        expect(await request.json()).toEqual({ username: 'testuser' });
        return HttpResponse.json(
          { token: 'mock-token' },
          { headers: { 'Set-Cookie': 'session=mock; HttpOnly' } }
        );
      })
    );

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-client': 'verdaccio-ui' },
      body: JSON.stringify({ username: 'testuser' }),
    });

    expect(response.status).toBe(200);
    expect(response.headers.getSetCookie()).toEqual(['session=mock; HttpOnly']);
    expect(await response.json()).toEqual({ token: 'mock-token' });
  });

  it('preserves HTTP error status and body through the UI API client', async () => {
    server.use(
      http.get(endpoint, () => HttpResponse.json({ error: 'invalid session' }, { status: 401 }))
    );

    const response = API.request(endpoint);
    await expect(response).rejects.toBeInstanceOf(CustomError);
    await expect(response).rejects.toMatchObject({ code: 401, message: 'invalid session' });
    await expect(response).rejects.toThrow('invalid session');
  });

  it('propagates a mocked network error', async () => {
    server.use(http.get(endpoint, () => HttpResponse.error()));

    await expect(API.request(endpoint)).rejects.toThrow();
  });

  it('preserves binary tarball bytes through the UI API client', async () => {
    const bytes = new Uint8Array([0x1f, 0x8b, 0x00, 0xff, 0x80]);
    server.use(
      http.get(
        endpoint,
        () => new HttpResponse(bytes, { headers: { 'Content-Type': 'application/octet-stream' } })
      )
    );

    const blob = await API.request<Blob>(endpoint);
    expect(new Uint8Array(await blob.arrayBuffer())).toEqual(bytes);
  });

  it('aborts an in-flight request without delivering its response', async () => {
    const started = Promise.withResolvers<void>();
    const reply = Promise.withResolvers<Response>();
    server.use(
      http.get(endpoint, () => {
        started.resolve();
        return reply.promise;
      })
    );
    const controller = new AbortController();
    const response = API.request(endpoint, 'GET', { signal: controller.signal });

    try {
      await Promise.race([
        started.promise,
        response.then(() => {
          throw new Error('Request completed before the handler started');
        }),
      ]);
      controller.abort();
      await expect(response).rejects.toMatchObject({ name: 'AbortError' });
    } finally {
      reply.resolve(HttpResponse.json({ late: true }));
    }
  });

  it('restores the original handlers after a scenario overrides them', async () => {
    const readmeUrl = 'http://localhost:9000/-/verdaccio/data/package/readme/jquery';
    const initial = await (await fetch(readmeUrl)).text();
    expect(initial.length).toBeGreaterThan(0);
    server.use(http.get(readmeUrl, () => HttpResponse.text('overridden')));
    expect(await (await fetch(readmeUrl)).text()).toBe('overridden');

    server.resetHandlers();

    expect(await (await fetch(readmeUrl)).text()).toBe(initial);
  });

  it('blocks unhandled requests before they reach a real server', async () => {
    const reachedServer = vi.fn((_request, response) => response.end('unexpected network request'));
    const listener = createServer(reachedServer).listen(0, '127.0.0.1');
    vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      await once(listener, 'listening');
      const address = listener.address();
      if (!address || typeof address === 'string') throw new Error('Expected a TCP listener');

      await expect(fetch(`http://127.0.0.1:${address.port}/unhandled`)).rejects.toThrow();
      expect(reachedServer).not.toHaveBeenCalled();
    } finally {
      if (listener.listening) {
        listener.closeAllConnections();
        await new Promise<void>((resolve, reject) =>
          listener.close((error) => (error ? reject(error) : resolve()))
        );
      }
    }
  });

  it('keeps the Storybook worker compatible with the installed MSW client', async () => {
    const require = createRequire(import.meta.url);
    const [worker, installed] = await Promise.all([
      readFile(path.resolve(import.meta.dirname, '../public/mockServiceWorker.js'), 'utf8'),
      readFile(require.resolve('msw/mockServiceWorker.js'), 'utf8'),
    ]);
    for (const constant of ['PACKAGE_VERSION', 'INTEGRITY_CHECKSUM']) {
      const declaration = new RegExp(`const ${constant} = ['"]([^'"]+)['"]`);
      const expected = installed.match(declaration)?.[1];
      expect(expected).toBeDefined();
      expect(worker.match(declaration)?.[1]).toBe(expected);
    }
  });
});
