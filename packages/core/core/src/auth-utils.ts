import { minimatch } from 'minimatch';

import type { PackageAccess, PackageList, Security } from '@verdaccio/types';

import { TOKEN_BASIC, TOKEN_BEARER } from './constants';

const URL_PARSE_BASE = 'http://localhost';
const LOGIN_PATH = /\/-\/user\/org\.couchdb\.user:[^/]+(\/-rev\/[^/]+)?\/?$/;

interface LoginRequest {
  method?: string;
  url?: string;
  headers?: { authorization?: string };
}

export interface CookieSessionToken {
  expires: Date;
}

export function createSessionToken(): CookieSessionToken {
  const tenHoursTime = 10 * 60 * 60 * 1000;

  return {
    // npmjs.org sets 10h expire
    expires: new Date(Date.now() + tenHoursTime),
  };
}

export function getAuthenticatedMessage(user: string): string {
  return `you are authenticated as '${user}'`;
}

export function buildUserBuffer(name: string, password: string): Buffer {
  return Buffer.from(`${name}:${password}`, 'utf8');
}

export function buildToken(type: string, token: string): string {
  return `${capitalize(type)} ${token}`;
}

export function getMatchedPackagesSpec(
  pkgName: string,
  packages: PackageList
): PackageAccess | void {
  for (const i in packages) {
    // match case-insensitively, npm package names are case-insensitive
    if (minimatch(pkgName, i, { nocase: true })) {
      return packages[i];
    }
  }
  return;
}

/** Clients log in and add users with `GET`/`PUT /-/user/org.couchdb.user:<name>`. */
export function isLoginRequest(req: Pick<LoginRequest, 'method' | 'url'>): boolean {
  if (req.method !== 'PUT' && req.method !== 'GET') {
    return false;
  }
  // match the path the router serves, normalized the same way as makeURLrelative
  try {
    return LOGIN_PATH.test(new URL(req.url ?? '', URL_PARSE_BASE).pathname);
  } catch {
    return false;
  }
}

/** A login request still carrying the client's saved token, which may be stale. */
export function isBearerLoginRequest(req: LoginRequest): boolean {
  return isLoginRequest(req) && hasAuthorizationScheme(req, TOKEN_BEARER);
}

/** Clients retry the login of an existing user with Basic on `GET`/`PUT /-/user/...`, the only routes accepting it. */
export function isBasicLoginRequest(req: LoginRequest, security?: Security): boolean {
  if (security?.api?.basicLogin === false) {
    return false;
  }
  return isLoginRequest(req) && hasAuthorizationScheme(req, TOKEN_BASIC);
}

function hasAuthorizationScheme(req: LoginRequest, scheme: string): boolean {
  const authorization = req.headers?.authorization;
  return (
    typeof authorization === 'string' &&
    authorization.split(' ')[0].toUpperCase() === scheme.toUpperCase()
  );
}

function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}
