import type { Application } from 'express';
import path from 'node:path';
import supertest from 'supertest';
import { beforeAll, beforeEach, describe, expect, test, vi } from 'vitest';

import { HEADERS, HTTP_STATUS } from '@verdaccio/core';
import { setup } from '@verdaccio/logger';
import { publishVersion } from '@verdaccio/test-helper';

import { initializeServer } from './helper';

const mockManifest = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: (...args: any[]) => mockManifest()(...args) }));

const PRIVATE_PACKAGE = 'private-pkg';
const ROUTES = [
  '/-/verdaccio/data/packages',
  `/-/verdaccio/data/sidebar/${PRIVATE_PACKAGE}`,
  `/-/verdaccio/data/package/readme/${PRIVATE_PACKAGE}`,
  `/-/verdaccio/data/search/${PRIVATE_PACKAGE}`,
];

const bearer = (token: string) => `Bearer ${token}`;

describe('generated tokens on the web endpoints', () => {
  let app: Application;
  let loginToken: string;

  async function createToken(options = {}): Promise<{ key: string; token: string }> {
    const response = await supertest(app)
      .post('/-/npm/v1/tokens')
      .set(HEADERS.AUTHORIZATION, bearer(loginToken))
      .send({ password: 'test', readonly: false, cidr_whitelist: [], ...options })
      .expect(HTTP_STATUS.OK);
    return response.body;
  }

  const get = (route: string, token: string) =>
    supertest(app).get(route).set(HEADERS.AUTHORIZATION, bearer(token));

  const changePassword = (token: string) =>
    supertest(app)
      .put('/-/verdaccio/sec/reset_password')
      .set(HEADERS.AUTHORIZATION, bearer(token))
      .send({ password: { old: 'test', new: 'newPassword' } });

  beforeAll(async () => {
    await setup({});
    mockManifest.mockReturnValue(() => ({
      staticPath: path.join(import.meta.dirname, 'static'),
      manifestFiles: {
        js: ['runtime.js', 'vendors.js', 'main.js'],
      },
      manifest: require('./partials/manifest/manifest.json'),
    }));
  });

  beforeEach(async () => {
    app = await initializeServer('generated-token.yaml');
    await publishVersion(app, PRIVATE_PACKAGE, '1.0.0', { readme: 'my readme' }).expect(
      HTTP_STATUS.CREATED
    );
    const response = await supertest(app)
      .put('/-/user/org.couchdb.user:test')
      .send({ name: 'test', password: 'test' })
      .expect(HTTP_STATUS.CREATED);
    loginToken = response.body.token;
  });

  test.each(ROUTES)('should accept a valid token on %s', async (route) => {
    const { token } = await createToken({ readonly: true });
    const response = await get(route, token).expect(HTTP_STATUS.OK);
    expect(response.text).toMatch(/private-pkg|my readme/);
  });

  test.each(ROUTES)('should reject a deleted token on %s', async (route) => {
    const { key, token } = await createToken();
    await supertest(app)
      .delete(`/-/npm/v1/tokens/token/${key}`)
      .set(HEADERS.AUTHORIZATION, bearer(loginToken))
      .expect(HTTP_STATUS.OK);
    await get(route, token).expect(HTTP_STATUS.FORBIDDEN);
  });

  test.each(ROUTES)('should apply the address list of a token on %s', async (route) => {
    const { token } = await createToken({ cidr_whitelist: ['192.0.2.0/24'] });
    await get(route, token).expect(HTTP_STATUS.FORBIDDEN);
  });

  test('should reject changes with a read-only token', async () => {
    const { token } = await createToken({ readonly: true });
    await changePassword(token).expect(HTTP_STATUS.FORBIDDEN);
  });

  test('should keep the web session working', async () => {
    const response = await supertest(app)
      .post('/-/verdaccio/sec/login')
      .send({ username: 'test', password: 'test' })
      .expect(HTTP_STATUS.OK);
    for (const route of ROUTES) {
      await get(route, response.body.token).expect(HTTP_STATUS.OK);
    }
    await changePassword(response.body.token).expect(HTTP_STATUS.OK);
  });
});
