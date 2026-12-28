import path from 'node:path';
import supertest from 'supertest';
import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import { API_ERROR, HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import { setup } from '@verdaccio/logger';
import { Storage } from '@verdaccio/store';

import { initializeServer } from '../../helper';

beforeAll(async () => {
  await setup({});
});

const mockManifest = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: (...args: any[]) => mockManifest()(...args) }));

const validSessionId = '12345678-1234-1234-1234-123456789012';

describe('signup API', () => {
  beforeAll(() => {
    mockManifest.mockReturnValue(() => ({
      staticPath: path.join(import.meta.dirname, '../../static'),
      manifestFiles: {
        js: ['runtime.js', 'vendors.js', 'main.js'],
      },
      manifest: require('../../partials/manifest/manifest.json'),
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('should reject signup with invalid sessionId', async () => {
    return supertest(await initializeServer('create-user-test.yaml'))
      .put('/-/verdaccio/sec/signup')
      .send(
        JSON.stringify({
          password: 'newuser123',
          email: 'new@test.com',
          sessionId: 'invalid-short',
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HTTP_STATUS.BAD_REQUEST)
      .then((response) => {
        expect(response.body.error).toEqual(API_ERROR.SESSION_ID_INVALID);
      });
  });

  test('should reject signup with missing name', async () => {
    return supertest(await initializeServer('create-user-test.yaml'))
      .put('/-/verdaccio/sec/signup')
      .send(
        JSON.stringify({
          password: 'newuser123',
          email: 'new@test.com',
          sessionId: validSessionId,
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HTTP_STATUS.BAD_REQUEST)
      .then((response) => {
        expect(response.body.error).toEqual(API_ERROR.BAD_DATA);
      });
  });

  test('should reject signup with missing password', async () => {
    return supertest(await initializeServer('create-user-test.yaml'))
      .put('/-/verdaccio/sec/signup')
      .send(
        JSON.stringify({
          name: 'newuser',
          email: 'new@test.com',
          sessionId: validSessionId,
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HTTP_STATUS.BAD_REQUEST);
  });

  test('should reject signup with missing email', async () => {
    return supertest(await initializeServer('create-user-test.yaml'))
      .put('/-/verdaccio/sec/signup')
      .send(
        JSON.stringify({
          name: 'newuser',
          password: 'newuser123',
          sessionId: validSessionId,
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HTTP_STATUS.BAD_REQUEST);
  });

  test('should create user successfully', async () => {
    return supertest(await initializeServer('create-user-test.yaml'))
      .put('/-/verdaccio/sec/signup')
      .send(
        JSON.stringify({
          name: 'newuser',
          password: 'newuser123',
          email: 'new@test.com',
          sessionId: validSessionId,
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HTTP_STATUS.OK)
      .then((response) => {
        expect(response.body.token).toBeDefined();
        expect(response.body.username).toEqual('newuser');
        // the UI stores this as its web session: it must be the web JWT,
        // not the opaque npm API token
        const [, payload] = response.body.token.split('.');
        expect(payload).toBeDefined();
        const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
        expect(decoded.name).toEqual('newuser');
        expect(decoded.exp).toBeGreaterThan(Date.now() / 1000);
      });
  });

  test('should not register signup route when createUser flag is disabled', async () => {
    return supertest(await initializeServer('default-test.yaml'))
      .put('/-/verdaccio/sec/signup')
      .send(
        JSON.stringify({
          password: 'newuser123',
          email: 'new@test.com',
          sessionId: validSessionId,
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HTTP_STATUS.CANNOT_HANDLE);
  });

  test('should report a storage failure on signup', async () => {
    const app = await initializeServer('create-user-test.yaml');
    vi.spyOn(Storage.prototype, 'readTokens').mockRejectedValueOnce(new Error('storage failure'));

    await supertest(app)
      .put('/-/verdaccio/sec/signup')
      .send({
        name: 'storage_down',
        password: 'newuser123',
        email: 'new@test.com',
        sessionId: validSessionId,
      })
      .expect(HTTP_STATUS.INTERNAL_ERROR)
      .expect({ error: API_ERROR.INTERNAL_SERVER_ERROR });
  });
});
