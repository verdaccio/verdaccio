import express from 'express';
import path from 'node:path';
import supertest from 'supertest';
import { beforeAll, describe, expect, test, vi } from 'vitest';

import { Config as AppConfig, ROLES, createRemoteUser, getDefaultConfig } from '@verdaccio/config';
import {
  API_ERROR,
  HEADERS,
  HTTP_STATUS,
  SUPPORT_ERRORS,
  TOKEN_BEARER,
  authUtils,
  errorUtils,
} from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';
import { errorReportingMiddleware, final, handleError } from '@verdaccio/middleware';
import type { Config } from '@verdaccio/types';

import type { $RequestExtend } from '../src';
import { Auth } from '../src';
import {
  authChangePasswordConf,
  authPluginFailureConf,
  authPluginPassThrougConf,
  authProfileConf,
} from './helper/plugin';

beforeAll(async () => {
  await setup({});
});

const buildToken = authUtils.buildToken;
// valid 32-character secret for AES-256 encryption tests
const TEST_SECRET = 'b2df428b9929d3ace7c598bbf4e496b2';
// 'juan:password' encrypted with TEST_SECRET in the previous AES token format.
const PREVIOUS_FORMAT_TOKEN =
  'NjEwOTYyMTA5MTBmMjY2ZWQyZWU3OWIxYzRlZjRkZjQ6OWNiMjViYWZiZThlY2NiMDdiOTIwYTIwZDA=';

// to avoid flaky test generate same random key
vi.mock('@verdaccio/core', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...(actual as object),
    generateRandomSecretKey: () => 'GCYW/3IJzQI6GvPmy9sbMkFoiL7QLVw',
  };
});

describe('AuthTest', () => {
  describe('default', () => {
    test('should init correctly', async () => {
      const config: Config = new AppConfig({ ...authProfileConf });
      config.checkSecretKey(TEST_SECRET);

      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();
    });

    test('should load default auth plugin', async () => {
      const config: Config = new AppConfig({ ...authProfileConf, auth: undefined });
      config.checkSecretKey(TEST_SECRET);

      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();
    });
  });

  describe('utils', () => {
    test('should load custom algorithm', async () => {
      const config: Config = new AppConfig({
        ...authProfileConf,
        auth: { htpasswd: { algorithm: 'sha1', file: './foo' } },
      });
      config.checkSecretKey(TEST_SECRET);

      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();
    });
  });

  describe('authenticate', () => {
    describe('test authenticate states', () => {
      test('should be a success login', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        const groups = ['test'];

        auth.authenticate('foo', 'bar', callback);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null, {
          groups: [
            'test',
            ROLES.$ALL,
            ROLES.$AUTH,
            ROLES.DEPRECATED_ALL,
            ROLES.DEPRECATED_AUTH,
            ROLES.ALL,
          ],
          name: 'foo',
          real_groups: groups,
        });
      });

      test('should be a fail on login', async () => {
        const config: Config = new AppConfig(authPluginFailureConf);
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();

        auth.authenticate('foo', 'bar', callback);
        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(errorUtils.getInternalError());
      });
    });

    // plugins are free to send whatever they want, so, we need to test some scenarios
    // that might make break the request
    // the @ts-ignore below are intended
    describe('test authenticate out of control inputs from plugins', () => {
      test('should skip falsy values', async () => {
        const config: Config = new AppConfig({ ...authPluginPassThrougConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        let index = 0;

        // as defined by https://developer.mozilla.org/en-US/docs/Glossary/Falsy
        for (const value of [false, 0, '', null, undefined, NaN]) {
          // @ts-ignore
          auth.authenticate(null, value, callback);
          const call = callback.mock.calls[index++];
          expect(call[0]).toBeDefined();
          expect(call[1]).toBeUndefined();
        }
      });

      test('should return an error for truthy non-array groups', async () => {
        const config: Config = new AppConfig({ ...authPluginPassThrougConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();

        for (const [index, value] of [true, 1, 'test', {}, { length: 0 }].entries()) {
          // @ts-ignore
          auth.authenticate(null, value, callback);
          expect(callback).toHaveBeenCalledTimes(index + 1);
          expect(callback).toHaveBeenNthCalledWith(
            index + 1,
            errorUtils.getInternalError(API_ERROR.BAD_FORMAT_USER_GROUP)
          );
        }
      });

      test('should skip empty array', async () => {
        const config: Config = new AppConfig({ ...authPluginPassThrougConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        const value = [];

        // @ts-ignore
        auth.authenticate(null, value, callback);
        expect(callback.mock.calls).toHaveLength(1);
        expect(callback.mock.calls[0][0]).toBeDefined();
        expect(callback.mock.calls[0][1]).toBeUndefined();
      });

      test('should accept valid array', async () => {
        const config: Config = new AppConfig({ ...authPluginPassThrougConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        let index = 0;

        for (const value of [[''], ['1'], ['0'], ['000']]) {
          // @ts-ignore
          auth.authenticate(null, value, callback);
          const call = callback.mock.calls[index++];
          expect(call[0]).toBeNull();
          expect(call[1].real_groups).toBe(value);
        }
      });
    });

    test('should success first plugin, ignore subsequent plugins', async () => {
      const config: Config = new AppConfig({
        ...getDefaultConfig(),
        plugins: path.join(import.meta.dirname, './partials/plugin'),
        auth: {
          success: {},
          'no-access': {},
        },
      });
      config.checkSecretKey(TEST_SECRET);
      const auth: Auth = new Auth(config, logger);
      await auth.init();

      return new Promise((resolve) => {
        auth.authenticate('foo', 'bar', (err, value) => {
          expect(value).toEqual({
            name: 'foo',
            groups: ['test', ROLES.$ALL, '$authenticated', '@all', '@authenticated', 'all'],
            real_groups: ['test'],
          });
          resolve(value);
        });
      });
    });

    test('should fail first plugin, success second plugin', async () => {
      const config: Config = new AppConfig({
        ...getDefaultConfig(),
        plugins: path.join(import.meta.dirname, './partials/plugin'),
        auth: {
          'no-access': {},
          success: {},
        },
      });
      config.checkSecretKey(TEST_SECRET);
      const auth: Auth = new Auth(config, logger);
      await auth.init();

      return new Promise((resolve) => {
        auth.authenticate('foo', 'bar', (err, value) => {
          expect(value).toEqual({
            name: 'foo',
            groups: ['test', ROLES.$ALL, '$authenticated', '@all', '@authenticated', 'all'],
            real_groups: ['test'],
          });
          resolve(value);
        });
      });
    });
  });

  describe('changePassword', () => {
    test('should fail if the plugin does not provide implementation', async () => {
      const config: Config = new AppConfig({ ...authProfileConf });
      config.checkSecretKey(TEST_SECRET);
      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();
      const callback = vi.fn();

      auth.changePassword('foo', 'bar', 'newFoo', callback);

      expect(callback).toHaveBeenCalledTimes(1);
      expect(callback).toHaveBeenCalledWith(
        errorUtils.getInternalError(SUPPORT_ERRORS.PLUGIN_MISSING_INTERFACE)
      );
    });
    test('should handle plugin does provide implementation', async () => {
      const config: Config = new AppConfig({ ...authChangePasswordConf });
      config.checkSecretKey(TEST_SECRET);
      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();
      const callback = vi.fn();
      auth.add_user('foo', 'bar', vi.fn());
      auth.changePassword('foo', 'bar', 'newFoo', callback);
      expect(callback).toHaveBeenCalledTimes(1);
      expect(callback).toHaveBeenCalledWith(null, true);
    });
  });

  describe('allow_access', () => {
    describe('no custom allow_access implementation provided', () => {
      // when allow_access is not implemented, the groups must match
      // exactly with the packages access group
      test('should fail if groups do not match exactly', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        const groups = ['test'];

        auth.allow_access(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(
          errorUtils.getForbidden('user foo is not allowed to access package foo')
        );
      });

      test('should success if groups do not match exactly', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        // $all comes from configuration file
        const groups = [ROLES.$ALL];

        auth.allow_access(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null, true);
      });
    });
  });

  describe('allow_publish', () => {
    describe('no custom allow_publish implementation provided', () => {
      // when allow_access is not implemented, the groups must match
      // exactly with the packages access group
      test('should fail if groups do not match exactly', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        const groups = ['test'];

        auth.allow_publish(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(
          errorUtils.getForbidden('user foo is not allowed to publish package foo')
        );
      });

      test('should success if groups do match exactly', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        // $all comes from configuration file
        const groups = [ROLES.$AUTH];

        auth.allow_publish(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null, true);
      });
    });
  });
  describe('allow_unpublish', () => {
    describe('no custom allow_unpublish implementation provided', () => {
      test('should fail if groups do not match exactly', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);

        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        const groups = ['test'];

        auth.allow_unpublish(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(
          errorUtils.getForbidden('user foo is not allowed to unpublish package foo')
        );
      });

      test('should handle missing unpublish method (special case to handle legacy configurations)', async () => {
        const config: Config = new AppConfig({
          ...authProfileConf,
          packages: {
            ...authProfileConf.packages,
            '**': {
              access: ['$all'],
              publish: ['$authenticated'],
              // it forces publish handle the access
              unpublish: undefined,
              proxy: ['npmjs'],
            },
          },
        });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        const groups = ['test'];

        auth.allow_unpublish(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(
          errorUtils.getForbidden('user foo is not allowed to publish package foo')
        );
      });

      test('should success if groups do match exactly', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });

        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();
        // $all comes from configuration file
        const groups = [ROLES.$AUTH];

        auth.allow_unpublish(
          { packageName: 'foo' },
          { name: 'foo', groups, real_groups: groups },
          callback
        );

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null, true);
      });
    });
  });

  describe('add_user', () => {
    describe('error handling', () => {
      // when allow_access is not implemented, the groups must match
      // exactly with the packages access group
      test('should not fail if adduser is not implemented', async () => {
        const config: Config = new AppConfig({ ...authProfileConf });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();

        auth.add_user('juan', 'password', callback);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null, {
          groups: [
            'test',
            ROLES.$ALL,
            ROLES.$AUTH,
            ROLES.DEPRECATED_ALL,
            ROLES.DEPRECATED_AUTH,
            ROLES.ALL,
          ],
          name: 'juan',
          real_groups: ['test'],
        });
      });

      test('should fail if adduser fails internally (exception)', async () => {
        const config: Config = new AppConfig({
          ...getDefaultConfig(),
          plugins: path.join(import.meta.dirname, './partials/plugin'),
          auth: {
            adduser: {},
          },
        });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();

        // note: username to make plugin fail
        auth.add_user('fail', 'password', callback);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(new Error('bad username'));
      });

      test('should skip to the next plugin and fail', async () => {
        const config: Config = new AppConfig({
          ...getDefaultConfig(),
          plugins: path.join(import.meta.dirname, './partials/plugin'),
          auth: {
            adduser: {},
            // plugin implement adduser with fail auth
            fail: {},
          },
        });
        config.checkSecretKey(TEST_SECRET);
        const auth: Auth = new Auth(config, logger);
        await auth.init();
        expect(auth).toBeDefined();

        const callback = vi.fn();

        // note: username to make plugin fail
        auth.add_user('skip', 'password', callback);

        expect(callback).toHaveBeenCalledTimes(1);
        expect(callback).toHaveBeenCalledWith(null, {
          groups: [
            'test',
            ROLES.$ALL,
            ROLES.$AUTH,
            ROLES.DEPRECATED_ALL,
            ROLES.DEPRECATED_AUTH,
            ROLES.ALL,
          ],
          name: 'skip',
          real_groups: ['test'],
        });
      });
    });
    test('should success if adduser', async () => {
      const config: Config = new AppConfig({
        ...getDefaultConfig(),
        plugins: path.join(import.meta.dirname, './partials/plugin'),
        auth: {
          adduser: {},
        },
      });
      config.checkSecretKey(TEST_SECRET);
      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();

      const callback = vi.fn();

      auth.add_user('something', 'password', callback);

      expect(callback).toHaveBeenCalledTimes(1);
      expect(callback).toHaveBeenCalledWith(null, {
        groups: ['test', '$all', '$authenticated', '@all', '@authenticated', 'all'],
        name: 'something',
        real_groups: ['test'],
      });
    });
    test('should handle legacy add_user method', async () => {
      const config: Config = new AppConfig({
        ...getDefaultConfig(),
        plugins: path.join(import.meta.dirname, './partials/plugin'),
        auth: {
          'adduser-legacy': {},
        },
      });
      config.checkSecretKey(TEST_SECRET);
      const auth: Auth = new Auth(config, logger);
      await auth.init();
      expect(auth).toBeDefined();

      const callback = vi.fn();

      auth.add_user('something', 'password', callback);

      expect(callback).toHaveBeenCalledTimes(1);
      expect(callback).toHaveBeenCalledWith(null, {
        groups: ['test', '$all', '$authenticated', '@all', '@authenticated', 'all'],
        name: 'something',
        real_groups: ['test'],
      });
    });
  });
  describe('middlewares', () => {
    describe('apiJWTmiddleware', () => {
      const secret = TEST_SECRET;
      const getServer = async function (auth) {
        const app = express();
        app.use(express.json({ strict: false, limit: '10mb' }));

        app.use(errorReportingMiddleware(logger) as any);
        app.use(auth.apiJWTmiddleware());
        const respondWithUser = (req, res, next) => {
          if ((req as $RequestExtend).remote_user.error) {
            next(new Error((req as $RequestExtend).remote_user.error));
          } else {
            next({ user: (req as $RequestExtend).remote_user });
          }
        };
        app.get('/{*any}', respondWithUser);
        app.put('/{*any}', respondWithUser);
        app.use(handleError(logger) as any);
        app.use(final as any);
        return app;
      };

      describe('legacy signature', () => {
        describe('error cases', () => {
          test('should handle invalid auth token', async () => {
            const config: Config = new AppConfig({ ...authProfileConf });
            config.checkSecretKey(secret);
            const auth = new Auth(config, logger);
            await auth.init();
            const app = await getServer(auth);
            return supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, 'Bearer foo')
              .expect(HTTP_STATUS.UNAUTHORIZED);
          });

          test('should handle missing auth header', async () => {
            const config: Config = new AppConfig({ ...authProfileConf });
            config.checkSecretKey(secret);
            const auth = new Auth(config, logger);
            await auth.init();
            const app = await getServer(auth);
            return supertest(app).get(`/`).expect(HTTP_STATUS.OK);
          });
        });

        describe('aes token handling', () => {
          test('should handle valid auth token', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({ ...authProfileConf });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const token = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);
            const res = await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);
            expect(res.body.user.name).toEqual('juan');
          });

          test('should cache a successful legacy auth token', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({
              ...authProfileConf,
              server: { legacyAuthCache: { enabled: true } },
            });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const authenticateSpy = vi.spyOn(auth, 'authenticate');
            const token = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);

            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);
            const res = await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);

            expect(res.body.user.name).toEqual('juan');
            expect(authenticateSpy).toHaveBeenCalledTimes(1);
            authenticateSpy.mockRestore();
          });

          test('should reject basic auth in legacy auth mode', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({
              ...authProfileConf,
              server: { legacyAuthCache: { enabled: true } },
            });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const authenticateSpy = vi.spyOn(auth, 'authenticate');
            const token = Buffer.from(payload).toString('base64');
            const app = await getServer(auth);

            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken('Basic', token))
              .expect(HTTP_STATUS.UNAUTHORIZED);

            expect(authenticateSpy).not.toHaveBeenCalled();
            authenticateSpy.mockRestore();
          });

          test('should authenticate a valid jwt bearer in legacy auth mode', async () => {
            const config: Config = new AppConfig({ ...authProfileConf });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const token = (await auth.jwtEncrypt(
              createRemoteUser('jwt_user', [ROLES.ALL]),
              {}
            )) as string;
            const app = await getServer(auth);
            const res = await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);
            expect(res.body.user.name).toEqual('jwt_user');
          });

          test('should share an in-flight legacy auth token verification', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({
              ...authProfileConf,
              server: { legacyAuthCache: { enabled: true } },
            });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const authenticateSpy = vi
              .spyOn(auth, 'authenticate')
              .mockImplementation((_username, _password, cb): void => {
                setTimeout(() => cb(null, createRemoteUser('juan', ['test'])), 10);
              });
            const token = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);

            const [firstResponse, secondResponse] = await Promise.all([
              supertest(app)
                .get(`/`)
                .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
                .expect(HTTP_STATUS.OK),
              supertest(app)
                .get(`/`)
                .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
                .expect(HTTP_STATUS.OK),
            ]);

            expect(firstResponse.body.user.name).toEqual('juan');
            expect(secondResponse.body.user.name).toEqual('juan');
            expect(authenticateSpy).toHaveBeenCalledTimes(1);
            authenticateSpy.mockRestore();
          });

          test('should clear in-flight legacy auth token verification when authenticate throws', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({
              ...authProfileConf,
              server: { legacyAuthCache: { enabled: true } },
            });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const authenticateSpy = vi.spyOn(auth, 'authenticate').mockImplementation((): void => {
              throw new TypeError('plugin group error: invalid type for function');
            });
            const token = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);

            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.INTERNAL_ERROR);
            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.INTERNAL_ERROR);

            expect(authenticateSpy).toHaveBeenCalledTimes(2);
            authenticateSpy.mockRestore();
          });

          test('should authenticate again when the legacy auth token changes', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({
              ...authProfileConf,
              server: { legacyAuthCache: { enabled: true } },
            });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const authenticateSpy = vi.spyOn(auth, 'authenticate');
            const firstToken = auth.aesEncrypt(payload) as string;
            const secondToken = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);

            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, firstToken))
              .expect(HTTP_STATUS.OK);
            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, secondToken))
              .expect(HTTP_STATUS.OK);

            expect(firstToken).not.toEqual(secondToken);
            expect(authenticateSpy).toHaveBeenCalledTimes(2);
            authenticateSpy.mockRestore();
          });

          test('should not cache the legacy auth token by default', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({ ...authProfileConf });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const authenticateSpy = vi.spyOn(auth, 'authenticate');
            const token = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);

            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);
            await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);

            expect(authenticateSpy).toHaveBeenCalledTimes(2);
            authenticateSpy.mockRestore();
          });

          test('should handle invalid auth token', async () => {
            const payload = 'juan:password';
            const config: Config = new AppConfig({ ...authPluginFailureConf });
            // intended to force key generator (associated with mocks above)
            config.checkSecretKey(undefined);
            const auth = new Auth(config, logger);
            await auth.init();
            const token = auth.aesEncrypt(payload) as string;
            const app = await getServer(auth);
            return await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.INTERNAL_ERROR);
          });
        });
      });
      describe('login routes', () => {
        const loginUrl = '/-/user/org.couchdb.user:juan';
        const anonymousGroups = [
          ROLES.$ALL,
          ROLES.$ANONYMOUS,
          ROLES.DEPRECATED_ALL,
          ROLES.DEPRECATED_ANONYMOUS,
        ];
        const createAuth = async (conf = authProfileConf) => {
          const config: Config = new AppConfig({ ...conf });
          config.checkSecretKey(TEST_SECRET);
          const auth = new Auth(config, logger);
          await auth.init();
          return auth;
        };

        test.each([
          ['PUT', loginUrl],
          ['GET', `${loginUrl}?write=true`],
          ['PUT', `${loginUrl}/-rev/1-abc`],
        ])('should treat an invalid token on %s %s as anonymous', async (method, url) => {
          const app = await getServer(await createAuth());
          const res = await supertest(app)
            [method.toLowerCase()](url)
            .set(HEADERS.AUTHORIZATION, 'Bearer foo')
            .expect(HTTP_STATUS.OK);
          expect(res.body.user.groups).toEqual(anonymousGroups);
        });

        test('should treat a token whose password no longer works as anonymous', async () => {
          const auth = await createAuth();
          // what the default plugin answers when no auth plugin accepts the password
          vi.spyOn(auth, 'authenticate').mockImplementation((_user, _password, callback) =>
            callback(errorUtils.getForbidden(API_ERROR.BAD_USERNAME_PASSWORD))
          );
          const token = auth.aesEncrypt('juan:old-password') as string;
          const app = await getServer(auth);
          const res = await supertest(app)
            .put(loginUrl)
            .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
            .expect(HTTP_STATUS.OK);
          expect(res.body.user.groups).toEqual(anonymousGroups);
        });

        test.each(['current', 'previous'])(
          'should report auth backend errors for %s-format AES tokens',
          async (format) => {
            const auth = await createAuth(authPluginFailureConf);
            const token =
              format === 'previous'
                ? PREVIOUS_FORMAT_TOKEN
                : (auth.aesEncrypt('juan:password') as string);
            const app = await getServer(auth);
            return supertest(app)
              .get(`${loginUrl}?write=true`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.INTERNAL_ERROR);
          }
        );

        test('should still reject an invalid token on other routes', async () => {
          const app = await getServer(await createAuth());
          return supertest(app)
            .put('/-/user/token')
            .set(HEADERS.AUTHORIZATION, 'Bearer foo')
            .expect(HTTP_STATUS.UNAUTHORIZED);
        });
      });
      describe('jwt signature', () => {
        describe('error cases', () => {
          test('should handle invalid auth token and return anonymous', async () => {
            // @ts-expect-error
            const config: Config = new AppConfig({
              ...authProfileConf,
              ...{ security: { api: { jwt: { sign: { expiresIn: '29d' } } } } },
            });
            config.checkSecretKey(secret);
            const auth = new Auth(config, logger);
            await auth.init();
            const app = await getServer(auth);
            const res = await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, 'Bearer foo')
              .expect(HTTP_STATUS.OK);
            expect(res.body.user.groups).toEqual([
              ROLES.$ALL,
              ROLES.$ANONYMOUS,
              ROLES.DEPRECATED_ALL,
              ROLES.DEPRECATED_ANONYMOUS,
            ]);
          });

          test('should handle missing auth header', async () => {
            // @ts-expect-error
            const config: Config = new AppConfig({
              ...authProfileConf,
              ...{ security: { api: { jwt: { sign: { expiresIn: '29d' } } } } },
            });
            config.checkSecretKey(secret);
            const auth = new Auth(config, logger);
            await auth.init();
            const app = await getServer(auth);
            const res = await supertest(app).get(`/`).expect(HTTP_STATUS.OK);
            expect(res.body.user.groups).toEqual([
              ROLES.$ALL,
              ROLES.$ANONYMOUS,
              ROLES.DEPRECATED_ALL,
              ROLES.DEPRECATED_ANONYMOUS,
            ]);
          });

          test('should reject Basic auth credentials', async () => {
            // @ts-expect-error
            const config: Config = new AppConfig({
              ...authProfileConf,
              ...{ security: { api: { jwt: { sign: { expiresIn: '29d' } } } } },
            });
            config.checkSecretKey(secret);
            const auth = new Auth(config, logger);
            await auth.init();
            const app = await getServer(auth);
            const malformedToken = Buffer.from('test').toString('base64');
            return supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, `Basic ${malformedToken}`)
              .expect(HTTP_STATUS.UNAUTHORIZED);
          });

          test('should not authenticate a legacy token in jwt auth mode', async () => {
            // @ts-expect-error
            const config: Config = new AppConfig({
              ...authProfileConf,
              ...{ security: { api: { jwt: { sign: { expiresIn: '29d' } } } } },
            });
            config.checkSecretKey(TEST_SECRET);
            const auth = new Auth(config, logger);
            await auth.init();
            const token = auth.aesEncrypt('juan:password') as string;
            const app = await getServer(auth);
            const res = await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);
            expect(res.body.user.groups).toEqual([
              ROLES.$ALL,
              ROLES.$ANONYMOUS,
              ROLES.DEPRECATED_ALL,
              ROLES.DEPRECATED_ANONYMOUS,
            ]);
          });
        });
        describe('valid signature handlers', () => {
          test('should handle valid auth token', async () => {
            const config: Config = new AppConfig(
              // @ts-expect-error
              {
                ...authProfileConf,
                ...{ security: { api: { jwt: { sign: { expiresIn: '29d' } } } } },
              }
            );
            // intended to force key generator (associated with mocks above)
            config.checkSecretKey(undefined);
            const auth = new Auth(config, logger);
            await auth.init();
            const token = (await auth.jwtEncrypt(
              createRemoteUser('jwt_user', [ROLES.ALL]),
              config.security?.api?.jwt?.sign || {}
            )) as string;
            const app = await getServer(auth);
            const res = await supertest(app)
              .get(`/`)
              .set(HEADERS.AUTHORIZATION, buildToken(TOKEN_BEARER, token))
              .expect(HTTP_STATUS.OK);
            expect(res.body.user.name).toEqual('jwt_user');
          });
        });
      });
    });
  });
});
