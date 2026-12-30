import path from 'node:path';
import supertest from 'supertest';
import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import { Auth } from '@verdaccio/auth';
import { API_ERROR, HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import { setup } from '@verdaccio/logger';

import { initializeServer } from './helper';

beforeAll(async () => {
  await setup({});
});

const mockManifest = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: (...args: any[]) => mockManifest()(...args) }));

describe('test web server', () => {
  beforeAll(() => {
    mockManifest.mockReturnValue(() => ({
      staticPath: path.join(import.meta.dirname, 'static'),
      manifestFiles: {
        js: ['runtime.js', 'vendors.js', 'main.js'],
      },
      manifest: require('./partials/manifest/manifest.json'),
    }));
  });

  afterEach(() => {
    vi.clearAllMocks();
    mockManifest.mockClear();
  });

  test('should get 401', async () => {
    return supertest(await initializeServer('default-test.yaml'))
      .post('/-/verdaccio/sec/login')
      .send(
        JSON.stringify({
          username: 'test',
          password: 'password1',
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
      .expect(HTTP_STATUS.UNAUTHORIZED)
      .then((response) => {
        expect(response.body.error).toEqual(API_ERROR.BAD_USERNAME_PASSWORD);
        // WWW-Authenticate must not include Basic, otherwise browsers
        // show a native auth popup instead of letting the WebUI handle the error
        expect(response.headers['www-authenticate']).toBe('Bearer');
      });
  });

  test('should log in', async () => {
    return supertest(await initializeServer('default-test.yaml'))
      .post('/-/verdaccio/sec/login')
      .send(
        JSON.stringify({
          username: 'test',
          password: 'test',
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
      .expect(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE)
      .expect(HTTP_STATUS.OK)
      .then((res) => {
        expect(res.body.error).toBeUndefined();
        expect(res.body.token).toBeDefined();
        expect(res.body.token).toBeTruthy();
        expect(res.body.username).toMatch('test');
      });
  });

  test.each([
    {},
    { username: null, password: 'test' },
    { username: 1, password: 'test' },
    { username: ['test'], password: 'test' },
    { username: { toString: 1 }, password: 'test' },
    { username: 'test', password: null },
    { username: 'test', password: 1 },
    { username: 'test', password: ['test'] },
    { username: 'test', password: {} },
  ])('rejects malformed login credentials: %j', async (credentials) => {
    const api = supertest(await initializeServer('default-test.yaml'));
    const response = await api.post('/-/verdaccio/sec/login').send(credentials);

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(response.body.error).toBe(API_ERROR.USERNAME_PASSWORD_REQUIRED);
    await api.get('/-/ping').expect(HTTP_STATUS.OK);
  });

  test('log in should be disabled', async () => {
    return supertest(await initializeServer('login-disabled.yaml'))
      .post('/-/verdaccio/sec/login')
      .send(
        JSON.stringify({
          username: 'test',
          password: 'test',
        })
      )
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .expect(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON_CHARSET)
      .expect(HTTP_STATUS.CANNOT_HANDLE, JSON.stringify({ error: 'cannot handle this' }));
  });

  describe('internal failures', () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    test('should report a token failure on login', async () => {
      const app = await initializeServer('default-test.yaml');
      vi.spyOn(Auth.prototype, 'jwtEncrypt').mockRejectedValueOnce(new Error('token failure'));

      await supertest(app)
        .post('/-/verdaccio/sec/login')
        .send({ username: 'test', password: 'test' })
        .expect(HTTP_STATUS.INTERNAL_ERROR)
        .expect({ error: API_ERROR.INTERNAL_SERVER_ERROR });
    });
  });
});
