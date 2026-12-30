import type { Application } from 'express';
import { randomUUID } from 'node:crypto';
import supertest from 'supertest';
import { afterEach, describe, expect, test, vi } from 'vitest';

import { API_ERROR, HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import { Storage } from '@verdaccio/store';

import { createUser, initializeServer } from '../../integration/_helper';

const credentials = { username: 'test', password: 'password' };

async function createSession(app: Application): Promise<string> {
  const response = await supertest(app).post('/-/v1/login').send({}).expect(HTTP_STATUS.OK);
  return response.body.doneUrl.split('/-/v1/done/')[1];
}

function authenticateSession(app: Application, sessionId: string) {
  return supertest(app).post(`/-/v1/login_cli/${sessionId}`).send(credentials);
}

describe('login', () => {
  afterEach(() => {
    vi.restoreAllMocks();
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
  ])('rejects malformed session login credentials: %j', async (body) => {
    const app = await initializeServer('login.yaml');
    const sessionId = await createSession(app);
    const response = await supertest(app).post(`/-/v1/login_cli/${sessionId}`).send(body);

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(response.body.error).toBe(API_ERROR.USERNAME_PASSWORD_REQUIRED);
    await supertest(app).get('/-/ping').expect(HTTP_STATUS.OK);
  });

  test('should return login and done urls, set session id', async () => {
    const app = await initializeServer('login.yaml');

    const response = await supertest(app)
      .post('/-/v1/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON)
      .send(JSON.stringify({}));

    expect(response.status).toBe(HTTP_STATUS.OK);
    expect(response.headers['content-type']).toBe(HEADERS.JSON_CHARSET);
    expect(response.body).toEqual({
      loginUrl: expect.stringContaining('/-/web/login?next=/-/v1/login_cli/'),
      doneUrl: expect.stringContaining('/-/v1/done/'),
    });

    const sessionId = response.body.doneUrl.split('/-/v1/done/')[1];
    expect(sessionId.length).toBe(36);
  });

  test('should authenticate user using session id', async () => {
    const username = 'test';
    const password = 'password';
    const app = await initializeServer('login.yaml');
    await createUser(app, username, password);

    const response = await supertest(app)
      .post('/-/v1/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON)
      .send(JSON.stringify({}));

    expect(response.status).toBe(HTTP_STATUS.OK);

    const sessionId = response.body.doneUrl.split('/-/v1/done/')[1];

    const response2 = await supertest(app)
      .post(`/-/v1/login_cli/${sessionId}`)
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON)
      .send(
        JSON.stringify({
          username,
          password,
        })
      );

    expect(response2.status).toBe(HTTP_STATUS.CREATED);
    expect(response2.headers['content-type']).toBe(HEADERS.JSON_CHARSET);
    expect(response2.body).toEqual({
      ok: `you are authenticated as '${username}'`,
      token: expect.any(String),
    });
  });

  test('should return session token when polled', async () => {
    const username = 'test';
    const password = 'password';
    const app = await initializeServer('login.yaml');
    await createUser(app, username, password);

    const response = await supertest(app)
      .post('/-/v1/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON)
      .send(JSON.stringify({}));

    expect(response.status).toBe(HTTP_STATUS.OK);

    const sessionId = response.body.doneUrl.split('/-/v1/done/')[1];

    const response2 = await supertest(app)
      .post(`/-/v1/login_cli/${sessionId}`)
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON)
      .send(
        JSON.stringify({
          username,
          password,
        })
      );

    expect(response2.status).toBe(HTTP_STATUS.CREATED);

    const response3 = await supertest(app)
      .get(`/-/v1/done/${sessionId}`)
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.ACCEPT_ENCODING, HEADERS.JSON);

    expect(response3.status).toBe(HTTP_STATUS.OK);
    expect(response3.headers['content-type']).toBe(HEADERS.JSON_CHARSET);
    expect(response3.body).toEqual({
      token: expect.any(String),
    });
  });

  test('should reject a session that was not requested', async () => {
    const app = await initializeServer('login.yaml');
    await createUser(app, credentials.username, credentials.password);

    const response = await authenticateSession(app, randomUUID());

    expect(response.status).toBe(HTTP_STATUS.BAD_REQUEST);
    expect(response.body.error).toBe(API_ERROR.SESSION_ID_INVALID);
  });

  test('should authenticate a session only once', async () => {
    const app = await initializeServer('login.yaml');
    await createUser(app, credentials.username, credentials.password);
    const sessionId = await createSession(app);

    await authenticateSession(app, sessionId).expect(HTTP_STATUS.CREATED);
    await authenticateSession(app, sessionId).expect(HTTP_STATUS.BAD_REQUEST);

    // the rejected attempt leaves the token available for the client
    await supertest(app).get(`/-/v1/done/${sessionId}`).expect(HTTP_STATUS.OK);
    await authenticateSession(app, sessionId).expect(HTTP_STATUS.BAD_REQUEST);
  });

  test.each(['readTokens', 'deleteToken', 'saveToken'] as const)(
    'should report a storage failure on %s',
    async (method) => {
      const app = await initializeServer('login.yaml');
      await createUser(app, credentials.username, credentials.password);
      const sessionId = await createSession(app);
      vi.spyOn(Storage.prototype, method).mockRejectedValueOnce(new Error('storage failure'));

      const response = await authenticateSession(app, sessionId);

      expect(response.status).toBe(HTTP_STATUS.INTERNAL_ERROR);
      expect(response.body.error).toBe(API_ERROR.INTERNAL_SERVER_ERROR);
    }
  );
});
