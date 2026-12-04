import type { Application } from 'express';
import express from 'express';
import { isEmpty } from 'lodash-es';
import { once } from 'node:events';
import net from 'node:net';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import supertest from 'supertest';
import { expect } from 'vitest';

import { Auth } from '@verdaccio/auth';
import { Config, parseConfigFile } from '@verdaccio/config';
import {
  HEADERS,
  HEADER_TYPE,
  HTTP_STATUS,
  TOKEN_BEARER,
  authUtils,
  cryptoUtils,
  errorUtils,
} from '@verdaccio/core';
import { setup } from '@verdaccio/logger';
import { errorReportingMiddleware, final, handleError } from '@verdaccio/middleware';
import { Storage } from '@verdaccio/store';
import {
  generatePackageMetadata,
  initializeServer as initializeServerHelper,
} from '@verdaccio/test-helper';
import type { Author, ConfigYaml, GenericBody } from '@verdaccio/types';

import apiMiddleware from '../../src';

export const buildToken = authUtils.buildToken;

export const getConf = (conf: string) => {
  const configPath = path.join(import.meta.dirname, 'config', conf);
  const config = parseConfigFile(configPath);
  // custom config to avoid conflict with other tests
  config.auth.htpasswd.file = `${config.auth.htpasswd.file}-${cryptoUtils.generateRandomHexString()}`;
  return config;
};

export async function initializeServer(configName: string): Promise<Application> {
  const config = getConf(configName);
  return initializeServerHelper(config, [apiMiddleware], Storage);
}

export async function initializeServerWithContext(
  configName: string,
  overrides: Partial<ConfigYaml> = {}
) {
  const configObject = { ...getConf(configName), ...overrides };
  const app = express();
  const logger = await setup(configObject.log ?? {});
  const config = new Config(configObject);
  config.storage = path.join(os.tmpdir(), '/storage', cryptoUtils.generateRandomHexString());
  config.configPath = config.storage;

  const storage = new Storage(config, logger);
  await storage.init(config);
  const auth = new Auth(config, logger);
  await auth.init();

  app.use(express.json({ strict: false, limit: '10mb' }));
  app.use(errorReportingMiddleware(logger));
  app.use(apiMiddleware(config, auth, storage, logger));
  app.get('/{*any}', function (req, res, next) {
    next(errorUtils.getNotFound('resource not found'));
  });
  app.use(handleError(logger));
  app.use(final);

  app.use(function (request, response) {
    response.status(590);
    response.json({ error: 'cannot handle this' });
  });

  return { app, auth, config, logger, storage };
}

export function createUser(app: any, name: string, password: string): supertest.Test {
  return supertest(app)
    .put(`/-/user/org.couchdb.user:${name}`)
    .send({
      name: name,
      password: password,
    })
    .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
    .expect(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE)
    .expect(HTTP_STATUS.CREATED);
}

export async function getNewToken(app: any, credentials: any): Promise<string> {
  const response = await createUser(app, credentials.name, credentials.password);
  const { token, ok } = response.body;
  expect(ok).toBeDefined();
  expect(token).toBeDefined();
  expect(typeof token).toBe('string');
  return token;
}

export async function generateTokenCLI(app: any, token: string, payload: any): Promise<any> {
  return supertest(app)
    .post('/-/npm/v1/tokens')
    .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
    .send(JSON.stringify(payload))
    .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
    .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET);
}

export async function deleteTokenCLI(app: any, token: string, tokenToDelete: string): Promise<any> {
  return supertest(app)
    .delete(`/-/npm/v1/tokens/token/${tokenToDelete}`)
    .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
    .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
    .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
    .expect(HTTP_STATUS.OK);
}

export function publishVersionWithToken(
  app: any,
  pkgName: string,
  version: string,
  token: string,
  distTags?: GenericBody
): supertest.Test {
  const pkgMetadata = generatePackageMetadata(pkgName, version, distTags);

  return supertest(app)
    .put(`/${encodeURIComponent(pkgName)}`)
    .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
    .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
    .send(JSON.stringify(pkgMetadata))
    .set('accept', HEADERS.GZIP)
    .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON);
}

export function publishVersion(
  app: any,
  pkgName: string,
  version: string,
  distTags?: GenericBody
): supertest.Test {
  const pkgMetadata = generatePackageMetadata(pkgName, version, distTags);

  const test = supertest(app)
    .put(`/${encodeURIComponent(pkgName)}`)
    .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
    .send(JSON.stringify(pkgMetadata))
    .set('accept', HEADERS.GZIP)
    .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON);

  return test;
}

export function changeOwners(
  app: any,
  options: {
    maintainers: Author[];
    name: string;
    _rev: string;
    _id?: string;
  },
  token?: string
): supertest.Test {
  const { _rev, _id, maintainers } = options;
  const ownerManifest = {
    _rev,
    _id,
    maintainers,
  };

  const test = supertest(app)
    .put(`/${encodeURIComponent(options.name)}`)
    .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
    .send(JSON.stringify(ownerManifest))
    .set('accept', HEADERS.GZIP)
    .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON);

  if (typeof token === 'string' && isEmpty(token) === false) {
    test.set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token));
  }

  return test;
}

export function getDisTags(app: any, pkgName: string): supertest.Test {
  return supertest(app)
    .get(`/-/package/${encodeURIComponent(pkgName)}/dist-tags`)
    .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
    .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
    .expect(HTTP_STATUS.OK);
}

export function getPackage(
  app: any,
  token: string,
  pkgName: string,
  statusCode: number = HTTP_STATUS.OK
): supertest.Test {
  const test = supertest(app).get(`/${pkgName}`);

  if (typeof token === 'string' && isEmpty(token) === false) {
    test.set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token));
  }

  return test.expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET).expect(statusCode);
}

export type RawResponse = { status: number; body: string };

function readResponse(socket: net.Socket): Promise<RawResponse> {
  return new Promise((resolve, reject) => {
    let buffer = Buffer.alloc(0);
    const settle = (error?: Error, response?: RawResponse) => {
      socket.off('data', onData).off('error', settle).off('close', onClose);
      if (error) {
        reject(error);
      } else {
        resolve(response as RawResponse);
      }
    };
    const onClose = () => settle(new Error('socket closed before the response completed'));
    const onData = (chunk: Buffer) => {
      buffer = Buffer.concat([buffer, chunk]);
      const headerEnd = buffer.indexOf('\r\n\r\n');
      if (headerEnd === -1) {
        return;
      }
      const head = buffer.subarray(0, headerEnd).toString('latin1');
      const length = Number(/^content-length:\s*(\d+)\s*$/im.exec(head)?.[1]);
      if (Number.isNaN(length)) {
        settle(new Error(`response without content-length: ${head}`));
      } else if (buffer.length >= headerEnd + 4 + length) {
        const body = buffer.subarray(headerEnd + 4, headerEnd + 4 + length).toString('utf8');
        settle(undefined, { status: Number(head.split(' ')[1]), body });
      }
    };
    socket.on('data', onData).once('error', settle).once('close', onClose);
  });
}

/**
 * Sends the GET requests one after another over a single keep-alive socket (supertest opens one
 * per request); rejects if the server closes or resets the socket before every response arrives.
 */
export async function keepAliveGet(
  app: Application,
  paths: string[],
  headers: Record<string, string> = {}
): Promise<RawResponse[]> {
  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const socket = net.connect((server.address() as AddressInfo).port, '127.0.0.1');
  try {
    await once(socket, 'connect');
    const head = Object.entries({ host: 'localhost', accept: HEADERS.JSON, ...headers })
      .map(([name, value]) => `${name}: ${value}\r\n`)
      .join('');
    const responses: RawResponse[] = [];
    for (const path of paths) {
      const response = readResponse(socket);
      socket.write(`GET ${path} HTTP/1.1\r\n${head}\r\n`);
      responses.push(
        await response.catch((error: Error) => {
          throw new Error(`request ${responses.length + 1} of ${paths.length}: ${error.message}`);
        })
      );
    }
    return responses;
  } finally {
    socket.destroy();
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  }
}

/**
 * Sends a GET and drops the connection once `until` resolves, without reading the response.
 * Resolves after the server saw the socket close; the returned function shuts the server down.
 */
export async function abandonedGet(
  app: Application,
  path: string,
  options: {
    until: Promise<unknown>;
    headers?: Record<string, string>;
    reportError?: (err: unknown) => void;
  }
): Promise<() => Promise<void>> {
  const outer = express();
  outer.use((_req, res, next) => {
    if (options.reportError) {
      res.locals.report_error = options.reportError;
    }
    next();
  });
  outer.use(app);
  const server = outer.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const serverSocketClosed = once(server, 'connection').then(([socket]) => once(socket, 'close'));
  const socket = net.connect((server.address() as AddressInfo).port, '127.0.0.1');
  socket.on('error', () => {});
  await once(socket, 'connect');
  const head = Object.entries({ host: 'localhost', ...options.headers })
    .map(([name, value]) => `${name}: ${value}\r\n`)
    .join('');
  socket.write(`GET ${path} HTTP/1.1\r\n${head}\r\n`);
  await options.until;
  socket.destroy();
  await serverSocketClosed;
  await new Promise((resolve) => setImmediate(resolve));
  return async () => {
    server.closeAllConnections();
    await new Promise((resolve) => server.close(resolve));
  };
}
