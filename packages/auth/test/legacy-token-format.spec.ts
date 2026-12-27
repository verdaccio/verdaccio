import express from 'express';
import { createCipheriv, randomBytes } from 'node:crypto';
import supertest from 'supertest';
import { describe, expect, test, vi } from 'vitest';

import { Config as AppConfig, createRemoteUser } from '@verdaccio/config';
import {
  API_ERROR,
  HEADERS,
  HTTP_STATUS,
  TOKEN_BASIC,
  TOKEN_BEARER,
  authUtils,
  errorUtils,
} from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';
import { errorReportingMiddleware, final, handleError } from '@verdaccio/middleware';
import type { Config } from '@verdaccio/types';

import { Auth, buildUser } from '../src';
import { authProfileConf } from './helper/plugin';

setup({});

const secret = '35fabdd29b820d39125e76e6d85cc294';
const tokenKey = 'c5bd6d1ab8f7ab3a1ea9bd1b3eb1d5a3';

function createPreviousFormatToken(value: string): string {
  const iv = randomBytes(16);
  const cipher = createCipheriv('aes-256-ctr', secret, iv);
  const encrypted = cipher.update(value, 'utf8', 'hex') + cipher.final('hex');
  return Buffer.from(`${iv.toString('hex')}:${encrypted}`).toString('base64');
}

async function setupAuth() {
  const config: Config = new AppConfig({ ...authProfileConf });
  config.checkSecretKey(secret);
  const auth = new Auth(config, logger);
  await auth.init();
  const authenticate = vi.spyOn(auth, 'authenticate').mockImplementation((user, password, cb) => {
    if (user === 'juan' && password === 'password') {
      return cb(null, createRemoteUser('juan', ['test']));
    }
    return cb(errorUtils.getForbidden(API_ERROR.BAD_USERNAME_PASSWORD));
  });

  const app = express();
  app.use(errorReportingMiddleware(logger) as any);
  app.use(auth.apiJWTmiddleware());
  app.get('/', (req, _res, next) => next({ user: (req as any).remote_user }));
  app.use(handleError(logger) as any);
  app.use(final as any);

  const request = (token: string, scheme = TOKEN_BEARER) =>
    supertest(app).get('/').set(HEADERS.AUTHORIZATION, authUtils.buildToken(scheme, token));
  return { auth, authenticate, request };
}

describe('legacy api token format', () => {
  describe('current format', () => {
    test('accepts login tokens', async () => {
      const { auth, request } = await setupAuth();
      const res = await request(auth.aesEncrypt(buildUser('juan', 'password')) as string);

      expect(res.status).toBe(HTTP_STATUS.OK);
      expect(res.body.user.name).toBe('juan');
      expect(res.body.user.token).toBeUndefined();
    });

    test('accepts generated tokens and keeps their key', async () => {
      const { auth, request } = await setupAuth();
      const res = await request(auth.aesEncrypt(buildUser('juan', 'password', tokenKey)) as string);

      expect(res.status).toBe(HTTP_STATUS.OK);
      expect(res.body.user.token).toEqual({ key: tokenKey });
    });

    test('handles a token that is not valid', async () => {
      const { auth, authenticate, request } = await setupAuth();
      const token = auth.aesEncrypt(buildUser('juan', 'password', tokenKey)) as string;
      const res = await request(token.slice(0, -4));

      expect(res.status).toBe(HTTP_STATUS.UNAUTHORIZED);
      expect(res.body.error).toBe(API_ERROR.BAD_USERNAME_PASSWORD);
      expect(authenticate).not.toHaveBeenCalled();
    });

    test('keeps the error of the auth plugin', async () => {
      const { auth, authenticate, request } = await setupAuth();
      authenticate.mockImplementation((_user, _password, cb) =>
        cb(errorUtils.getServiceUnavailable('backend is down'))
      );
      const res = await request(auth.aesEncrypt(buildUser('juan', 'password')) as string);

      expect(res.status).toBe(HTTP_STATUS.SERVICE_UNAVAILABLE);
    });
  });

  describe('previous format', () => {
    test('accepts login tokens and warns only once', async () => {
      const { auth, request } = await setupAuth();
      const warn = vi.spyOn(auth.logger, 'warn');
      const token = createPreviousFormatToken(buildUser('juan', 'password'));

      expect((await request(token)).body.user.name).toBe('juan');
      expect((await request(token)).status).toBe(HTTP_STATUS.OK);
      expect(warn).toHaveBeenCalledTimes(1);
      warn.mockRestore();
    });

    test('accepts generated tokens and keeps their key', async () => {
      const { request } = await setupAuth();
      const res = await request(createPreviousFormatToken(buildUser('juan', 'password', tokenKey)));

      expect(res.status).toBe(HTTP_STATUS.OK);
      expect(res.body.user.token).toEqual({ key: tokenKey });
    });

    test('accepts a user name that starts with a brace', async () => {
      const { authenticate, request } = await setupAuth();
      await request(createPreviousFormatToken(buildUser('{juan', 'password')));

      expect(authenticate).toHaveBeenCalledWith('{juan', 'password', expect.any(Function));
    });

    test('handles an incomplete payload', async () => {
      const { authenticate, request } = await setupAuth();
      const payload = JSON.stringify({ user: 'juan', password: 'password' });
      const res = await request(createPreviousFormatToken(payload));

      expect(res.status).toBe(HTTP_STATUS.UNAUTHORIZED);
      expect(res.body.error).toBe(API_ERROR.BAD_USERNAME_PASSWORD);
      expect(authenticate).not.toHaveBeenCalled();
    });

    test('handles tokens that are not valid', async () => {
      const { auth, authenticate, request } = await setupAuth();
      const error = vi.spyOn(auth.logger, 'error');
      const unreadable = await request(createPreviousFormatToken('juan'));
      const rejected = await request(createPreviousFormatToken(buildUser('juan', 'other')));
      expect(error).not.toHaveBeenCalled();

      authenticate.mockImplementation((_user, _password, cb) =>
        cb(errorUtils.getServiceUnavailable('backend is down'))
      );
      const failed = await request(createPreviousFormatToken(buildUser('juan', 'password')));
      expect(error).toHaveBeenCalledWith(
        { error: 'backend is down' },
        'token authentication failed: @{error}'
      );
      error.mockRestore();

      for (const res of [unreadable, rejected, failed]) {
        expect(res.status).toBe(HTTP_STATUS.UNAUTHORIZED);
        expect(res.body).toEqual({ error: API_ERROR.BAD_USERNAME_PASSWORD });
      }
    });
  });

  test('handles basic credentials', async () => {
    const { request } = await setupAuth();
    const res = await request(Buffer.from('juan').toString('base64'), TOKEN_BASIC);

    expect(res.status).toBe(HTTP_STATUS.UNAUTHORIZED);
  });
});
