import type { Request, Response } from 'express';
import diagnostics from 'node:diagnostics_channel';
import { once } from 'node:events';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import apiMiddleware from '@verdaccio/api';
import type { Auth } from '@verdaccio/auth';
import { HTTP_STATUS, errorUtils } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';
import { Storage } from '@verdaccio/store';
import { initializeServer, publishVersion } from '@verdaccio/test-helper';

import routes from '../src';
import { getConf } from './helper';

const SEARCH_PATH = '/-/verdaccio/data/search/match';

const mockManifest = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: (...args: any[]) => mockManifest()(...args) }));

const RESPONSE_CHANNEL = 'http.client.response.finish';
const uplinkResponses: http.IncomingMessage[] = [];
const onUplinkResponse = (message: any) => uplinkResponses.push(message.response);

const servers: http.Server[] = [];
const agents: http.Agent[] = [];

beforeAll(async () => {
  await setup({});
  mockManifest.mockReturnValue(() => ({
    staticPath: path.join(import.meta.dirname, 'static'),
    manifestFiles: { js: ['runtime.js', 'vendors.js', 'main.js'] },
    manifest: require('./partials/manifest/manifest.json'),
  }));
});

afterEach(async () => {
  diagnostics.unsubscribe(RESPONSE_CHANNEL, onUplinkResponse);
  uplinkResponses.length = 0;
  vi.restoreAllMocks();
  agents.splice(0).forEach((agent) => agent.destroy());
  await Promise.all(
    servers.splice(0).map((server) => {
      server.closeAllConnections();
      return new Promise((resolve) => server.close(resolve));
    })
  );
});

async function listen(handler: http.RequestListener): Promise<string> {
  const server = http.createServer(handler).listen(0, '127.0.0.1');
  servers.push(server);
  await once(server, 'listening');
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
}

/** Uplink that records its search responses and leaves them for the test to answer. */
async function startUplink(onSearch: (res: http.ServerResponse) => void = () => {}) {
  const searches: http.ServerResponse[] = [];
  const url = await listen((_req, res) => {
    searches.push(res);
    onSearch(res);
  });
  return { url, searches };
}

function reply(res: http.ServerResponse, ...names: string[]): void {
  const objects = names.map((name) => ({ package: { name, version: '1.0.0' } }));
  res.end(JSON.stringify({ objects, total: objects.length }));
}

interface Exchange {
  res: Response;
  hasSearchListeners: () => boolean;
}

/** Registry on a real socket, exposing the instances and exchanges behind each search. */
async function startRegistry(
  uplinkUrls: string[] = [],
  beforeSearch: (req: Request, res: Response) => Promise<void> | void = () => {}
) {
  let auth!: Auth;
  let storage!: Storage;
  const exchanges: Exchange[] = [];
  const observe = (_config, authInstance: Auth, storageInstance: Storage) => {
    auth = authInstance;
    storage = storageInstance;
    return async (req: Request, res: Response, next) => {
      if (req.path !== SEARCH_PATH) {
        return next();
      }
      await beforeSearch(req, res);
      const count = () => res.listenerCount('close') + req.socket.listenerCount('close');
      const baseline = count();
      exchanges.push({ res, hasSearchListeners: () => count() > baseline });
      next();
    };
  };
  const config = getConf('search-abort.yaml');
  config.uplinks = Object.fromEntries(
    uplinkUrls.map((url, index) => [`uplink${index}`, { url, retry: 0 }])
  ) as any;
  const app = await initializeServer(
    config,
    [observe, apiMiddleware, { async: true, routes }],
    Storage
  );
  await publishVersion(app, 'local-match', '1.0.0');
  const url = await listen(app);
  return { url, exchanges, auth, storage, search: vi.spyOn(storage, 'search') };
}

function startSearch(url: string, agent?: http.Agent) {
  const request = http.get(`${url}${SEARCH_PATH}`, { agent });
  const response = (async () => {
    const [res] = (await once(request, 'response')) as [http.IncomingMessage];
    let body = '';
    for await (const chunk of res) body += chunk;
    return { status: res.statusCode, body: JSON.parse(body) };
  })();
  // a disconnected client rejects; tests that need the response await it themselves
  response.catch(() => {});
  return { response, disconnect: () => request.destroy() };
}

const names = (body: any[]) => body.map((item) => item.package.name);
const signalOf = (search, call = 0): AbortSignal => search.mock.calls[call][0].abort.signal;
/** Lets already settled promises run their continuations. */
const flush = () => new Promise((resolve) => setImmediate(resolve));

describe('web search cancellation', () => {
  test.each([
    { phase: 'before the headers', onSearch: undefined, bodiesRead: 0 },
    {
      phase: 'in the middle of the body',
      onSearch: (res: http.ServerResponse) => res.write('{"objects":['),
      bodiesRead: 2,
    },
  ])(
    'closes every uplink request when the client leaves $phase',
    async ({ onSearch, bodiesRead }) => {
      const uplinks = [await startUplink(onSearch), await startUplink(onSearch)];
      const registry = await startRegistry(uplinks.map(({ url }) => url));
      const error = vi.spyOn(logger, 'error').mockImplementation(() => {});
      diagnostics.subscribe(RESPONSE_CHANNEL, onUplinkResponse);

      const client = startSearch(registry.url);
      await vi.waitFor(() => uplinks.forEach(({ searches }) => expect(searches).toHaveLength(1)));
      // the registry side of each uplink response, so the body is known to be partially read
      await vi.waitFor(() =>
        expect(uplinkResponses.filter((res) => res.readableDidRead)).toHaveLength(bodiesRead)
      );
      expect(uplinkResponses.every((res) => !res.complete)).toBe(true);
      client.disconnect();

      await vi.waitFor(() =>
        uplinks.forEach(({ searches }) => expect(searches[0].destroyed).toBe(true))
      );
      expect(signalOf(registry.search).aborted).toBe(true);
      await vi.waitFor(() => expect(registry.exchanges[0].hasSearchListeners()).toBe(false));
      expect(error).not.toHaveBeenCalled();
    }
  );

  test('does not search for a client that left before the handler ran', async () => {
    const reached = Promise.withResolvers<void>();
    const registry = await startRegistry([], async (_req, res) => {
      reached.resolve();
      await once(res, 'close');
    });

    const client = startSearch(registry.url);
    await reached.promise;
    client.disconnect();

    await vi.waitFor(() => expect(registry.exchanges).toHaveLength(1));
    await flush();
    expect(registry.search).not.toHaveBeenCalled();
    expect(registry.exchanges[0].hasSearchListeners()).toBe(false);
  });

  test.each(['resolves', 'rejects'])(
    'stops waiting for the storage and skips access checks when it later %s',
    async (outcome) => {
      const registry = await startRegistry();
      const pending = Promise.withResolvers<any[]>();
      registry.search.mockReturnValue(pending.promise);
      const access = vi.spyOn(registry.auth, 'allow_access');
      const error = vi.spyOn(logger, 'error').mockImplementation(() => {});

      const client = startSearch(registry.url);
      await vi.waitFor(() => expect(registry.search).toHaveBeenCalled());
      client.disconnect();
      await vi.waitFor(() => expect(registry.exchanges[0].hasSearchListeners()).toBe(false));

      if (outcome === 'resolves') {
        pending.resolve([{ package: { name: 'local-match', version: '1.0.0' } }]);
      } else {
        pending.reject(new Error('late storage failure'));
      }
      await flush();
      expect(access).not.toHaveBeenCalled();
      expect(registry.exchanges[0].res.headersSent).toBe(false);
      expect(error).not.toHaveBeenCalled();
    }
  );

  test.each([
    { outcome: 'allow', args: [null, true] },
    { outcome: 'fail', args: [errorUtils.getInternalError('late auth failure')] },
  ])('stops waiting for access checks that later $outcome', async ({ args }) => {
    const registry = await startRegistry();
    const callbacks: ((...args: any[]) => void)[] = [];
    vi.spyOn(registry.auth, 'allow_access').mockImplementation((_pkg, _user, callback) => {
      callbacks.push(callback as any);
    });
    const error = vi.spyOn(logger, 'error').mockImplementation(() => {});

    const client = startSearch(registry.url);
    await vi.waitFor(() => expect(callbacks).toHaveLength(1));
    client.disconnect();
    await vi.waitFor(() => expect(registry.exchanges[0].hasSearchListeners()).toBe(false));

    callbacks[0](...args);
    await flush();
    expect(registry.exchanges[0].res.headersSent).toBe(false);
    expect(error).not.toHaveBeenCalled();
  });

  test('keeps the search of another client running', async () => {
    const uplink = await startUplink();
    const registry = await startRegistry([uplink.url]);

    const leaving = startSearch(registry.url);
    await vi.waitFor(() => expect(uplink.searches).toHaveLength(1));
    const staying = startSearch(registry.url);
    await vi.waitFor(() => expect(uplink.searches).toHaveLength(2));
    leaving.disconnect();
    await vi.waitFor(() => expect(uplink.searches[0].destroyed).toBe(true));

    expect(signalOf(registry.search, 1).aborted).toBe(false);
    reply(uplink.searches[1], 'remote-match');
    const { status, body } = await staying.response;
    expect(status).toBe(HTTP_STATUS.OK);
    expect(names(body)).toEqual(['local-match', 'remote-match']);
  });

  test('releases its listeners on a reused connection and ignores its later close', async () => {
    const uplink = await startUplink((res) => reply(res, 'remote-match'));
    const registry = await startRegistry([uplink.url]);
    const agent = new http.Agent({ keepAlive: true, maxSockets: 1 });
    agents.push(agent);
    const sockets = new Set();

    for (let i = 0; i < 12; i++) {
      const { status, body } = await startSearch(registry.url, agent).response;
      expect(status).toBe(HTTP_STATUS.OK);
      expect(names(body)).toEqual(['local-match', 'remote-match']);
      sockets.add(registry.exchanges[i].res.req.socket);
      expect(registry.exchanges[i].hasSearchListeners()).toBe(false);
    }
    expect(sockets.size).toBe(1);

    const [socket] = sockets as Set<any>;
    agent.destroy();
    await vi.waitFor(() => expect(socket.destroyed).toBe(true));
    await flush();
    for (let i = 0; i < 12; i++) {
      expect(signalOf(registry.search, i).aborted).toBe(false);
    }
  });

  test.each([
    { failure: 'storage error', status: HTTP_STATUS.INTERNAL_ERROR },
    { failure: 'access check error', status: HTTP_STATUS.INTERNAL_ERROR },
    { failure: 'access denied by a 403', status: HTTP_STATUS.OK },
  ])('answers a connected client on $failure', async ({ failure, status }) => {
    const registry = await startRegistry();
    if (failure === 'storage error') {
      registry.search.mockRejectedValue(new Error('storage failure'));
    } else {
      const error =
        status === HTTP_STATUS.OK
          ? errorUtils.getForbidden()
          : errorUtils.getInternalError('auth failure');
      vi.spyOn(registry.auth, 'allow_access').mockImplementation((_pkg, _user, callback) =>
        callback(error)
      );
    }

    const result = await startSearch(registry.url).response;

    expect(result.status).toBe(status);
    if (status === HTTP_STATUS.OK) {
      expect(result.body).toEqual([]);
    }
    expect(registry.exchanges[0].hasSearchListeners()).toBe(false);
    expect(signalOf(registry.search).aborted).toBe(false);
  });
});
