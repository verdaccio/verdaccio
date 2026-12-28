import path from 'node:path';
import { beforeAll, describe, expect, test, vi } from 'vitest';

import {
  Config as AppConfig,
  ROLES,
  createAnonymousRemoteUser,
  createRemoteUser,
  getDefaultConfig,
  parseConfigFile,
} from '@verdaccio/config';
import type { VerdaccioError } from '@verdaccio/core';
import { API_ERROR, CHARACTER_ENCODING, authUtils, errorUtils, objectUtils } from '@verdaccio/core';
import { logger, setup } from '@verdaccio/logger';
import { aesDecrypt, verifyPayload } from '@verdaccio/signature';
import type { Config, RemoteUser } from '@verdaccio/types';

import type { ActionsAllowed, AllowActionCallbackResponse } from '../src';
import {
  Auth,
  allow_action,
  getApiToken,
  getDefaultPluginMethods,
  isBasicLoginRequest,
  isBearerLoginRequest,
  isLoginRequest,
  parseBasicLoginCredentials,
} from '../src';

// valid 32-character secret for AES-256 encryption tests
const TEST_SECRET = 'b2df428b9929d3ace7c598bbf4e496b2';

beforeAll(async () => {
  await setup({});
});

const parseConfigurationFile = (conf: string) => {
  const { name, ext } = path.parse(conf);
  const format = ext.startsWith('.') ? ext.substring(1) : 'yaml';

  return path.join(import.meta.dirname, `./partials/config/${format}/security/${name}.${format}`);
};

describe('Auth utilities', () => {
  vi.setConfig({ testTimeout: 20000 });

  const parseConfigurationSecurityFile = (name: string) => {
    return parseConfigurationFile(`security/${name}`);
  };

  function getConfig(configFileName: string, secret: string) {
    const conf = parseConfigFile(parseConfigurationSecurityFile(configFileName));
    const config = { ...objectUtils.mergeConfig(getDefaultConfig(), conf), secret };
    return new AppConfig(config);
  }

  async function getTokenByConfiguration(
    configFileName: string,
    username: string,
    password: string,
    secret = TEST_SECRET,
    methodToSpy: string,
    methodNotBeenCalled: string
  ): Promise<string> {
    const config: Config = getConfig(configFileName, secret);
    const auth: Auth = new Auth(config, logger);
    await auth.init();
    // @ts-ignore
    const spy = vi.spyOn(auth, methodToSpy);
    // @ts-ignore
    const spyNotCalled = vi.spyOn(auth, methodNotBeenCalled);
    const user: RemoteUser = {
      name: username,
      real_groups: ['test', '$all', '$authenticated', '@all', '@authenticated', 'all'],
      groups: ['company-role1', 'company-role2'],
    };
    const token = await getApiToken(auth, config, user, password);
    expect(spy).toHaveBeenCalled();
    expect(spy).toHaveBeenCalledTimes(1);
    expect(spyNotCalled).not.toHaveBeenCalled();
    expect(token).toBeDefined();

    return token as string;
  }

  const verifyJWT = (token: string, user: string, password: string, secret: string) => {
    const payload = verifyPayload(token, secret);
    expect(payload.name).toBe(user);
    expect(payload.groups).toBeDefined();
    expect(payload.groups).toEqual([
      'company-role1',
      'company-role2',
      'test',
      '$all',
      '$authenticated',
      '@all',
      '@authenticated',
      'all',
    ]);
    expect(payload.real_groups).toBeDefined();
    expect(payload.real_groups).toEqual([
      'test',
      '$all',
      '$authenticated',
      '@all',
      '@authenticated',
      'all',
    ]);
  };

  const verifyAES = (token: string, user: string, password: string, secret: string) => {
    // @ts-ignore
    const payload = aesDecrypt(token, secret).toString(CHARACTER_ENCODING.UTF8);
    const content = payload.split(':');

    expect(content[0]).toBe(user);
    expect(content[0]).toBe(password);
  };

  describe('getDefaultPlugins', () => {
    test('authentication should fail by default (default)', () => {
      const plugin = getDefaultPluginMethods(logger);
      plugin.authenticate('foo', 'bar', (error: any) => {
        expect(error).toEqual(errorUtils.getForbidden(API_ERROR.BAD_USERNAME_PASSWORD));
      });
    });

    test('add user should not fail by default (default)', () => {
      const plugin = getDefaultPluginMethods(logger);
      // @ts-ignore
      plugin.adduser('foo', 'bar', (error: any, access: any) => {
        expect(error).toEqual(null);
        expect(access).toEqual(true);
      });
    });
  });

  describe('allow_action', () => {
    describe('access/publish/unpublish and anonymous', () => {
      const packageAccess = {
        name: 'foo',
        version: undefined,
        access: ['foo'],
        unpublish: false,
      };

      // const type = 'access';
      test.each(['access', 'publish', 'unpublish'])(
        'should restrict %s to anonymous users',
        (type) => {
          allow_action(type as ActionsAllowed, logger)(
            createAnonymousRemoteUser(),
            {
              ...packageAccess,
              [type]: ['foo'],
            },
            (error: VerdaccioError | null, allowed: AllowActionCallbackResponse) => {
              expect(error).not.toBeNull();
              expect(allowed).toBeUndefined();
            }
          );
        }
      );

      test.each(['access', 'publish', 'unpublish'])(
        'should allow %s to anonymous users',
        (type) => {
          allow_action(type as ActionsAllowed, logger)(
            createAnonymousRemoteUser(),
            {
              ...packageAccess,
              [type]: [ROLES.$ANONYMOUS],
            },
            (error: VerdaccioError | null, allowed: AllowActionCallbackResponse) => {
              expect(error).toBeNull();
              expect(allowed).toBe(true);
            }
          );
        }
      );

      test.each(['access', 'publish', 'unpublish'])(
        'should allow %s only if user is anonymous if the logged user has groups',
        (type) => {
          allow_action(type as ActionsAllowed, logger)(
            createRemoteUser('juan', ['maintainer', 'admin']),
            {
              ...packageAccess,
              [type]: [ROLES.$ANONYMOUS],
            },
            (error: VerdaccioError | null, allowed: AllowActionCallbackResponse) => {
              expect(error).not.toBeNull();
              expect(allowed).toBeUndefined();
            }
          );
        }
      );

      test.each(['access', 'publish', 'unpublish'])(
        'should allow %s only if user is anonymous match any other groups',
        (type) => {
          allow_action(type as ActionsAllowed, logger)(
            createRemoteUser('juan', ['maintainer', 'admin']),
            {
              ...packageAccess,
              [type]: ['admin', 'some-other-group', ROLES.$ANONYMOUS],
            },
            (error: VerdaccioError | null, allowed: AllowActionCallbackResponse) => {
              expect(error).toBeNull();
              expect(allowed).toBe(true);
            }
          );
        }
      );

      test.each(['access', 'publish', 'unpublish'])(
        'should not allow %s anonymous if other groups are defined and does not match',
        (type) => {
          allow_action(type as ActionsAllowed, logger)(
            createRemoteUser('juan', ['maintainer', 'admin']),
            {
              ...packageAccess,
              [type]: ['bla-bla-group', 'some-other-group', ROLES.$ANONYMOUS],
            },
            (error: VerdaccioError | null, allowed: AllowActionCallbackResponse) => {
              expect(error).not.toBeNull();
              expect(allowed).toBeUndefined();
            }
          );
        }
      );
    });
  });

  describe('createRemoteUser', () => {
    test('create remote user', () => {
      expect(createRemoteUser('test', [])).toEqual({
        name: 'test',
        real_groups: [],
        groups: ['$all', '$authenticated', '@all', '@authenticated', 'all'],
      });
    });
    test('create remote user with groups', () => {
      expect(createRemoteUser('test', ['group1', 'group2'])).toEqual({
        name: 'test',
        real_groups: ['group1', 'group2'],
        groups: ['group1', 'group2', '$all', '$authenticated', '@all', '@authenticated', 'all'],
      });
    });
    test('create anonymous remote user', () => {
      expect(createAnonymousRemoteUser()).toEqual({
        name: undefined,
        real_groups: [],
        groups: ['$all', '$anonymous', '@all', '@anonymous'],
      });
    });
  });

  describe('getApiToken test', () => {
    test('should sign token with aes and security missing', async () => {
      const token = await getTokenByConfiguration(
        'security-missing',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'aesEncrypt',
        'jwtEncrypt'
      );

      verifyAES(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
      expect(typeof token === 'string').toBeTruthy();
    });

    test('should sign token with aes and security empty', async () => {
      const token = await getTokenByConfiguration(
        'security-empty',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'aesEncrypt',
        'jwtEncrypt'
      );

      verifyAES(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
      expect(typeof token === 'string').toBeTruthy();
    });

    test('should sign token with aes', async () => {
      const token = await getTokenByConfiguration(
        'security-basic',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'aesEncrypt',
        'jwtEncrypt'
      );

      verifyAES(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
      expect(typeof token === 'string').toBeTruthy();
    });

    test('should sign token with legacy and jwt disabled', async () => {
      const token = await getTokenByConfiguration(
        'security-no-legacy',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'aesEncrypt',
        'jwtEncrypt'
      );

      expect(typeof token === 'string').toBeTruthy();
      verifyAES(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
    });

    test('should sign token with legacy enabled and jwt enabled', async () => {
      const token = await getTokenByConfiguration(
        'security-jwt-legacy-enabled',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'jwtEncrypt',
        'aesEncrypt'
      );

      verifyJWT(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
      expect(typeof token === 'string').toBeTruthy();
    });

    test('should sign token with jwt enabled', async () => {
      const token = await getTokenByConfiguration(
        'security-jwt',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'jwtEncrypt',
        'aesEncrypt'
      );

      expect(typeof token === 'string').toBeTruthy();
      verifyJWT(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
    });

    test('should sign with jwt when legacy is disabled and jwt is configured', async () => {
      const token = await getTokenByConfiguration(
        'security-jwt-legacy-disabled',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'jwtEncrypt',
        'aesEncrypt'
      );

      expect(typeof token === 'string').toBeTruthy();
      verifyJWT(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
    });

    test('should sign with aes when legacy is disabled and jwt is not configured', async () => {
      const token = await getTokenByConfiguration(
        'security-legacy-disabled',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'aesEncrypt',
        'jwtEncrypt'
      );

      expect(typeof token === 'string').toBeTruthy();
      verifyAES(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
    });

    test('should sign with aes when jwt has no sign options', async () => {
      const token = await getTokenByConfiguration(
        'security-jwt-no-sign',
        'test',
        'test',
        'b2df428b9929d3ace7c598bbf4e496b2',
        'aesEncrypt',
        'jwtEncrypt'
      );

      expect(typeof token === 'string').toBeTruthy();
      verifyAES(token, 'test', 'test', 'b2df428b9929d3ace7c598bbf4e496b2');
    });

    test('should not inherit jwt from a configuration loaded before', async () => {
      expect(getConfig('security-jwt', TEST_SECRET).security.api.jwt?.sign).toBeDefined();
      expect(getConfig('security-legacy-disabled', TEST_SECRET).security.api).toEqual({
        legacy: false,
      });
      expect(getConfig('security-missing', TEST_SECRET).security.api).toEqual({ legacy: true });
    });
  });

  describe('getAuthenticatedMessage test', () => {
    test('should sign token with jwt enabled', () => {
      expect(authUtils.getAuthenticatedMessage('test')).toBe("you are authenticated as 'test'");
    });
  });

  describe('isLoginRequest', () => {
    const login = '/-/user/org.couchdb.user:foo';

    test.each([
      ['PUT', login],
      ['GET', `${login}?write=true`],
      ['PUT', `${login}/-rev/1-abc`],
    ])('should match %s %s', (method, url) => {
      expect(isLoginRequest({ method, url })).toBe(true);
    });

    test.each([
      ['POST', login],
      ['DELETE', login],
      ['PUT', '/-/user/token'],
      ['GET', '/-/whoami'],
      ['PUT', `${login}/extra`],
    ])('should not match %s %s', (method, url) => {
      expect(isLoginRequest({ method, url })).toBe(false);
    });
  });

  describe('isBearerLoginRequest', () => {
    const login = '/-/user/org.couchdb.user:foo';
    const request = (method: string, url: string, authorization?: string) => ({
      method,
      url,
      headers: authorization ? { authorization } : {},
    });

    test('should match a Bearer token on a login route', () => {
      expect(isBearerLoginRequest(request('PUT', login, 'Bearer abc'))).toBe(true);
      expect(isBearerLoginRequest(request('GET', `${login}?write=true`, 'bearer abc'))).toBe(true);
    });

    test('should not match Basic, a missing header or other routes', () => {
      expect(isBearerLoginRequest(request('PUT', login, 'Basic abc'))).toBe(false);
      expect(isBearerLoginRequest(request('PUT', login))).toBe(false);
      expect(isBearerLoginRequest(request('GET', '/-/whoami', 'Bearer abc'))).toBe(false);
    });
  });

  describe('isBasicLoginRequest', () => {
    const basic = `Basic ${Buffer.from('foo:bar').toString('base64')}`;
    const request = (method: string, url: string, authorization?: string) => ({
      method,
      url,
      headers: authorization ? { authorization } : {},
    });
    const login = '/-/user/org.couchdb.user:foo';

    test.each([
      ['PUT', login],
      ['GET', `${login}?write=true`],
      ['PUT', `${login}/-rev/1-abc`],
    ])('should accept Basic on %s %s', (method, url) => {
      expect(isBasicLoginRequest(request(method, url, basic) as any)).toBe(true);
    });

    test('should accept the scheme in any case', () => {
      expect(
        isBasicLoginRequest(request('PUT', login, basic.replace('Basic', 'basic')) as any)
      ).toBe(true);
    });

    test.each([
      ['POST', login],
      ['DELETE', login],
      ['PUT', '/-/whoami'],
      ['GET', '/vue'],
      ['PUT', `${login}/extra`],
    ])('should reject Basic on %s %s', (method, url) => {
      expect(isBasicLoginRequest(request(method, url, basic) as any)).toBe(false);
    });

    test('should reject a missing or non Basic authorization header', () => {
      expect(isBasicLoginRequest(request('PUT', login) as any)).toBe(false);
      expect(isBasicLoginRequest(request('PUT', login, 'Bearer abc') as any)).toBe(false);
    });

    test('should reject everything when basicLogin is false', () => {
      const security = { api: { basicLogin: false } } as any;
      expect(isBasicLoginRequest(request('PUT', login, basic) as any, security)).toBe(false);
    });
  });

  describe('parseBasicLoginCredentials', () => {
    const encode = (value: string) => `Basic ${Buffer.from(value).toString('base64')}`;

    test('should split user and password', () => {
      expect(parseBasicLoginCredentials(encode('foo:bar'))).toEqual({
        user: 'foo',
        password: 'bar',
      });
    });

    test('should keep colons inside the password', () => {
      expect(parseBasicLoginCredentials(encode('foo:ba:r'))).toEqual({
        user: 'foo',
        password: 'ba:r',
      });
    });

    test('should accept an empty password', () => {
      expect(parseBasicLoginCredentials(encode('foo:'))).toEqual({ user: 'foo', password: '' });
    });

    test.each([['nocolon'], [':nouser'], ['']])('should reject %p', (value) => {
      expect(parseBasicLoginCredentials(encode(value))).toBeUndefined();
    });
  });
});
