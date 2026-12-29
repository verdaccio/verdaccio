import { describe, expect, test } from 'vitest';

import { authUtils } from '../src';

describe('Auth Utilities', () => {
  describe('createSessionToken', () => {
    test('should generate session token', () => {
      expect(authUtils.createSessionToken()).toHaveProperty('expires');
      expect(authUtils.createSessionToken().expires).toBeInstanceOf(Date);
    });
  });

  describe('getAuthenticatedMessage', () => {
    test('should generate user message token', () => {
      expect(authUtils.getAuthenticatedMessage('foo')).toEqual("you are authenticated as 'foo'");
    });
  });

  describe('buildUserBuffer', () => {
    test('should build user buffer', () => {
      expect(authUtils.buildUserBuffer('foo', 'bar')).toEqual(Buffer.from('foo:bar'));
    });
  });

  describe('buildToken', () => {
    test('should build Basic token', () => {
      expect(authUtils.buildToken('basic', 'foo')).toEqual('Basic foo');
    });
    test('should build Bearer token', () => {
      expect(authUtils.buildToken('bearer', 'foo')).toEqual('Bearer foo');
    });
  });

  describe('getMatchedPackagesSpec', () => {
    test('should test basic config', () => {
      const packages = {
        react: {
          access: 'admin',
          publish: 'admin',
          proxy: 'facebook',
        },
        angular: {
          access: 'admin',
          publish: 'admin',
          proxy: 'google',
        },
        '@*/*': {
          access: '$all',
          publish: '$authenticated',
          proxy: 'npmjs',
        },
        '**': {
          access: '$all',
          publish: '$authenticated',
          proxy: 'npmjs',
        },
      };
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('react', packages).proxy).toMatch('facebook');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('angular', packages).proxy).toMatch('google');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('vue', packages).proxy).toMatch('npmjs');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('@scope/vue', packages).proxy).toMatch('npmjs');
    });

    test('should test no ** wildcard on config', () => {
      const packages = {
        react: {
          access: 'admin',
          publish: 'admin',
          proxy: 'facebook',
        },
        angular: {
          access: 'admin',
          publish: 'admin',
          proxy: 'google',
        },
        '@fake/*': {
          access: '$all',
          publish: '$authenticated',
          proxy: 'npmjs',
        },
      };
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('react', packages).proxy).toMatch('facebook');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('angular', packages).proxy).toMatch('google');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('@fake/angular', packages).proxy).toMatch('npmjs');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('vue', packages)).toBeUndefined();
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('@scope/vue', packages)).toBeUndefined();
    });

    test('should match a rule regardless of package name casing', () => {
      const packages = {
        lodash: {
          access: 'admin',
          publish: 'admin',
          proxy: 'custom',
        },
        '@scope/*': {
          access: 'admin',
          publish: 'admin',
          proxy: 'custom',
        },
        '**': {
          access: '$all',
          publish: '$all',
          proxy: 'npmjs',
        },
      };
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('lodash', packages).proxy).toMatch('custom');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('Lodash', packages).proxy).toMatch('custom');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('LODASH', packages).proxy).toMatch('custom');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('@Scope/Pkg', packages).proxy).toMatch('custom');
    });

    test('should return multiple uplinks in given order', () => {
      const packages = {
        react: {
          access: 'admin',
          publish: 'admin',
          proxy: 'github npmjs',
        },
        angular: {
          access: 'admin',
          publish: 'admin',
          proxy: 'npmjs gitlab',
        },
        '@fake/*': {
          access: '$all',
          publish: '$authenticated',
          proxy: 'npmjs gitlab github',
        },
      };
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('react', packages).proxy).toMatch('github npmjs');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('angular', packages).proxy).toMatch('npmjs gitlab');
      // @ts-expect-error
      expect(authUtils.getMatchedPackagesSpec('@fake/angular', packages).proxy).toMatch(
        'npmjs gitlab github'
      );
    });
  });

  describe('isLoginRequest', () => {
    const login = '/-/user/org.couchdb.user:foo';

    test.each([
      ['PUT', login],
      ['GET', `${login}?write=true`],
      ['PUT', `${login}/-rev/1-abc`],
    ])('should match %s %s', (method, url) => {
      expect(authUtils.isLoginRequest({ method, url })).toBe(true);
    });

    test.each([
      ['POST', login],
      ['DELETE', login],
      ['PUT', '/-/user/token'],
      ['GET', '/-/whoami'],
      ['PUT', `${login}/extra`],
      ['GET', '/-/user/org.couchdb.user:foo\\..\\..\\..\\vue?write=true'],
    ])('should not match %s %s', (method, url) => {
      expect(authUtils.isLoginRequest({ method, url })).toBe(false);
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
      expect(authUtils.isBearerLoginRequest(request('PUT', login, 'Bearer abc'))).toBe(true);
      expect(
        authUtils.isBearerLoginRequest(request('GET', `${login}?write=true`, 'bearer abc'))
      ).toBe(true);
    });

    test('should not match Basic, a missing header or other routes', () => {
      expect(authUtils.isBearerLoginRequest(request('PUT', login, 'Basic abc'))).toBe(false);
      expect(authUtils.isBearerLoginRequest(request('PUT', login))).toBe(false);
      expect(authUtils.isBearerLoginRequest(request('GET', '/-/whoami', 'Bearer abc'))).toBe(false);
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
      expect(authUtils.isBasicLoginRequest(request(method, url, basic) as any)).toBe(true);
    });

    test('should accept the scheme in any case', () => {
      expect(
        authUtils.isBasicLoginRequest(request('PUT', login, basic.replace('Basic', 'basic')) as any)
      ).toBe(true);
    });

    test.each([
      ['POST', login],
      ['DELETE', login],
      ['PUT', '/-/whoami'],
      ['GET', '/vue'],
      ['PUT', `${login}/extra`],
    ])('should reject Basic on %s %s', (method, url) => {
      expect(authUtils.isBasicLoginRequest(request(method, url, basic) as any)).toBe(false);
    });

    test('should reject a missing or non Basic authorization header', () => {
      expect(authUtils.isBasicLoginRequest(request('PUT', login) as any)).toBe(false);
      expect(authUtils.isBasicLoginRequest(request('PUT', login, 'Bearer abc') as any)).toBe(false);
    });

    test('should reject everything when basicLogin is false', () => {
      const security = { api: { basicLogin: false } } as any;
      expect(authUtils.isBasicLoginRequest(request('PUT', login, basic) as any, security)).toBe(
        false
      );
    });
  });
});
