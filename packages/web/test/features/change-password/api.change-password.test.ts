import path from 'node:path';
import supertest from 'supertest';
import { afterEach, beforeAll, describe, expect, test, vi } from 'vitest';

import { Auth } from '@verdaccio/auth';
import { API_ERROR, APP_ERROR, HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import { setup } from '@verdaccio/logger';

import { initializeServer } from '../../helper';

beforeAll(async () => {
  await setup({});
});

const mockManifest = vi.hoisted(() => vi.fn());
vi.mock('@verdaccio/ui-theme', () => ({ default: (...args: any[]) => mockManifest()(...args) }));

describe('change password API', () => {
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
    vi.clearAllMocks();
  });

  test('should change password', async () => {
    const oldPass = 'test';
    const newPass = 'new-pass';

    const api = supertest(await initializeServer('default-test.yaml'));

    // Login with the old password.
    const loginRes = await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: oldPass,
        })
      )
      .expect(HTTP_STATUS.OK);

    // Change the password.
    await api
      .put('/-/verdaccio/sec/reset_password')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${loginRes.body.token}`)
      .send(
        JSON.stringify({
          password: {
            old: oldPass,
            new: newPass,
          },
        })
      )
      .expect(HTTP_STATUS.OK);

    // Verify that you cannot login with the old password.
    await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: oldPass,
        })
      )
      .expect(HTTP_STATUS.UNAUTHORIZED);

    // Verify that you can login with the new password.
    await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: newPass,
        })
      )
      .expect(HTTP_STATUS.OK);
  });

  test('should not change to invalid password', async () => {
    const oldPass = 'test';
    const newPass = '12'; // Invalid password: Too short.

    const api = supertest(await initializeServer('default-test.yaml'));

    // Login with the old password.
    const loginRes = await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: oldPass,
        })
      )
      .expect(HTTP_STATUS.OK);

    // Try changing to an invalid password.
    await api
      .put('/-/verdaccio/sec/reset_password')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${loginRes.body.token}`)
      .send(
        JSON.stringify({
          password: {
            old: oldPass,
            new: newPass,
          },
        })
      )
      .expect(HTTP_STATUS.BAD_REQUEST);

    // Verify that you cannot login with the new (invalid) password.
    await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: newPass,
        })
      )
      .expect(HTTP_STATUS.UNAUTHORIZED);

    // Verify that you can still login with the old password.
    await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: oldPass,
        })
      )
      .expect(HTTP_STATUS.OK);
  });

  describe('password request validation', () => {
    afterEach(() => {
      vi.restoreAllMocks();
    });

    test.each([
      ['missing body', undefined],
      ['empty body', {}],
      ['array body', []],
      ['null password', { password: null }],
      ['string password', { password: 'new-pass' }],
      ['number password', { password: 12345678 }],
      ['boolean password', { password: true }],
      ['array password', { password: [] }],
      ['empty password object', { password: {} }],
      ['missing old password', { password: { new: 'new-pass' } }],
      ['null old password', { password: { old: null, new: 'new-pass' } }],
      ['number old password', { password: { old: 1234, new: 'new-pass' } }],
      ['boolean old password', { password: { old: true, new: 'new-pass' } }],
      ['array old password', { password: { old: ['test'], new: 'new-pass' } }],
      ['object old password', { password: { old: {}, new: 'new-pass' } }],
      ['missing new password', { password: { old: 'test' } }],
      ['null new password', { password: { old: 'test', new: null } }],
      ['number new password', { password: { old: 'test', new: 12345678 } }],
      ['boolean new password', { password: { old: 'test', new: true } }],
      ['array new password', { password: { old: 'test', new: ['new-pass'] } }],
      ['object new password', { password: { old: 'test', new: {} } }],
      ['empty new password', { password: { old: 'test', new: '' } }],
    ])('should reject %s without changing credentials', async (_label, body) => {
      const api = supertest(await initializeServer('default-test.yaml'));
      const login = await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'test', password: 'test' })
        .expect(HTTP_STATUS.OK);
      const changePassword = vi.spyOn(Auth.prototype, 'changePassword');

      const response = await api
        .put('/-/verdaccio/sec/reset_password')
        .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${login.body.token}`)
        .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
        .send(body === undefined ? undefined : JSON.stringify(body))
        .expect(HTTP_STATUS.BAD_REQUEST);

      expect(response.body.error).toBe(APP_ERROR.PASSWORD_VALIDATION);
      expect(changePassword).not.toHaveBeenCalled();
      await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'test', password: 'test' })
        .expect(HTTP_STATUS.OK);
    });

    test('should apply the configured policy only to the new password', async () => {
      const api = supertest(await initializeServer('password-validation.yaml'));
      const login = await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'test', password: 'test' })
        .expect(HTTP_STATUS.OK);
      const changePassword = vi.spyOn(Auth.prototype, 'changePassword');

      const rejected = await api
        .put('/-/verdaccio/sec/reset_password')
        .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${login.body.token}`)
        .send({ password: { old: 'test', new: 'other-pass' } })
        .expect(HTTP_STATUS.BAD_REQUEST);
      expect(rejected.body.error).toBe(APP_ERROR.PASSWORD_VALIDATION);
      expect(changePassword).not.toHaveBeenCalled();

      await api
        .put('/-/verdaccio/sec/reset_password')
        .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${login.body.token}`)
        .send({ password: { old: 'test', new: 'new-pass' } })
        .expect(HTTP_STATUS.OK);
      await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'test', password: 'new-pass' })
        .expect(HTTP_STATUS.OK);
      await api
        .post('/-/verdaccio/sec/login')
        .send({ username: 'test', password: 'test' })
        .expect(HTTP_STATUS.UNAUTHORIZED);
    });

    test.each(['wrong-password', ''])(
      'should preserve credentials for an incorrect old password (%j)',
      async (old) => {
        const api = supertest(await initializeServer('default-test.yaml'));
        const login = await api
          .post('/-/verdaccio/sec/login')
          .send({ username: 'test', password: 'test' })
          .expect(HTTP_STATUS.OK);
        const changePassword = vi.spyOn(Auth.prototype, 'changePassword');
        await api
          .put('/-/verdaccio/sec/reset_password')
          .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${login.body.token}`)
          .send({ password: { old, new: 'new-pass' } })
          .expect(HTTP_STATUS.BAD_REQUEST)
          .expect({ error: 'invalid old password' });
        expect(changePassword).toHaveBeenCalledWith('test', old, 'new-pass', expect.any(Function));
        await api
          .post('/-/verdaccio/sec/login')
          .send({ username: 'test', password: 'test' })
          .expect(HTTP_STATUS.OK);
        await api
          .post('/-/verdaccio/sec/login')
          .send({ username: 'test', password: 'new-pass' })
          .expect(HTTP_STATUS.UNAUTHORIZED);
      }
    );

    test.each(['plugin failure with private details', 'invalid old password'])(
      'keeps unclassified plugin errors internal (%s)',
      async (message) => {
        const api = supertest(await initializeServer('default-test.yaml'));
        const login = await api
          .post('/-/verdaccio/sec/login')
          .send({ username: 'test', password: 'test' })
          .expect(HTTP_STATUS.OK);
        const spy = vi
          .spyOn(Auth.prototype, 'changePassword')
          .mockImplementationOnce((_name, _old, _new, cb) => cb(new Error(message)));
        try {
          await api
            .put('/-/verdaccio/sec/reset_password')
            .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${login.body.token}`)
            .send({ password: { old: 'test', new: 'new-pass' } })
            .expect(HTTP_STATUS.INTERNAL_ERROR)
            .expect({ error: API_ERROR.INTERNAL_SERVER_ERROR });
        } finally {
          spy.mockRestore();
        }
      }
    );

    test('should require authentication before validating the password body', async () => {
      const api = supertest(await initializeServer('default-test.yaml'));
      const changePassword = vi.spyOn(Auth.prototype, 'changePassword');
      await api.put('/-/verdaccio/sec/reset_password').send({}).expect(HTTP_STATUS.UNAUTHORIZED);
      expect(changePassword).not.toHaveBeenCalled();
    });
  });

  test('should not change password if flag is disabled', async () => {
    const oldPass = 'test';
    const newPass = 'new-pass';

    const api = supertest(await initializeServer('change-password-disabled.yaml'));

    // Login with the old password.
    const loginRes = await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: oldPass,
        })
      )
      .expect(HTTP_STATUS.OK);

    // Try changing the password.
    await api
      .put('/-/verdaccio/sec/reset_password')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .set(HEADER_TYPE.AUTHORIZATION, `Bearer ${loginRes.body.token}`)
      .send(
        JSON.stringify({
          password: {
            old: oldPass,
            new: newPass,
          },
        })
      )
      .expect(HTTP_STATUS.CANNOT_HANDLE);

    // Verify that you cannot login with the new (rejected) password.
    await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: newPass,
        })
      )
      .expect(HTTP_STATUS.UNAUTHORIZED);

    // Verify that you can still login with the old password.
    await api
      .post('/-/verdaccio/sec/login')
      .set(HEADER_TYPE.CONTENT_TYPE, HEADERS.JSON)
      .send(
        JSON.stringify({
          username: 'test',
          password: oldPass,
        })
      )
      .expect(HTTP_STATUS.OK);
  });
});
