import buildDebug from 'debug';
import type { RequestHandler, Response, Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import {
  getApiToken,
  isBasicLoginRequest,
  isBearerLoginRequest,
  parseBasicLoginCredentials,
} from '@verdaccio/auth';
import { createRemoteUser } from '@verdaccio/config';
import {
  API_ERROR,
  API_MESSAGE,
  HEADERS,
  HTTP_STATUS,
  authUtils,
  cryptoUtils,
  errorUtils,
  reqUtils,
  validationUtils,
} from '@verdaccio/core';
import { USER_API_ENDPOINTS, rateLimit } from '@verdaccio/middleware';
import type { Config, Logger, RemoteUser } from '@verdaccio/types';

import type { $NextFunctionVer, $RequestExtend } from '../types/custom';

const debug = buildDebug('verdaccio:api:user');

export default function (
  route: Router,
  auth: Auth,
  config: Config,
  logger: Logger,
  /** No-op unless the user logging in has two-factor enabled. */
  requireOtp: RequestHandler = (_req, _res, next) => next()
): void {
  async function issueLoginToken(
    req: $RequestExtend,
    res: Response,
    next: $NextFunctionVer,
    name: string,
    password: string,
    user: RemoteUser | undefined
  ): Promise<void> {
    const restoredRemoteUser: RemoteUser = createRemoteUser(name, user?.groups || []);
    const token = await getApiToken(auth, config, restoredRemoteUser, password);
    debug('login: new token');
    if (!token) {
      return next(errorUtils.getUnauthorized());
    }

    res.status(HTTP_STATUS.CREATED);
    res.set(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE);

    const message = authUtils.getAuthenticatedMessage(name);
    debug('login: created user message %o', message);

    return next({
      ok: message,
      token,
    });
  }

  function basicLoginAuth(req: $RequestExtend, _res: Response, next: $NextFunctionVer): void {
    if (!isBasicLoginRequest(req, config.security)) {
      return next();
    }

    const credentials = parseBasicLoginCredentials(req.headers.authorization as string);
    if (!credentials) {
      return next(errorUtils.getBadRequest(API_ERROR.BAD_USERNAME_PASSWORD));
    }

    auth.authenticate(credentials.user, credentials.password, (err, user): void => {
      // a failing backend is reported, not mistaken for an unknown user to register
      if (err && !(typeof err.status === 'number' && err.status < HTTP_STATUS.INTERNAL_ERROR)) {
        return next(err);
      }
      if (!err && user) {
        req.remote_user = user;
      }
      next();
    });
  }

  route.get(
    USER_API_ENDPOINTS.get_user,
    rateLimit(config?.userRateLimit),
    basicLoginAuth,
    function (req: $RequestExtend, res: Response, next: $NextFunctionVer): void {
      debug('verifying user');

      if (
        !req.remote_user ||
        typeof req.remote_user.name !== 'string' ||
        req.remote_user.name === ''
      ) {
        // Only fires when a custom auth plugin's apiJWTmiddleware records the failure here;
        // the bundled middleware propagates auth errors instead of storing them on remote_user.
        if (req.remote_user?.error) {
          debug('user authentication failed: %o', req.remote_user.error);
          // a malformed Authorization header is a client error, not a credential failure
          if (req.remote_user.error === API_ERROR.BAD_AUTH_HEADER) {
            return next(errorUtils.getBadRequest(API_ERROR.BAD_AUTH_HEADER));
          }
          return next(errorUtils.getUnauthorized(API_ERROR.BAD_USERNAME_PASSWORD));
        }
        // Credentials sent but still anonymous means they were rejected, except a stale token
        // on npm's `?write=true` GET, which npm sends before retrying the login with Basic.
        const isNpmLoginRetry = req.query.write === 'true' && isBearerLoginRequest(req);
        if (req.headers.authorization && !isNpmLoginRetry) {
          debug('credentials were provided but rejected');
          return next(errorUtils.getUnauthorized(API_ERROR.BAD_USERNAME_PASSWORD));
        }
        debug('user not logged in');
        res.status(HTTP_STATUS.OK);
        return next({ ok: false });
      }

      const orgCouchdbUser = reqUtils.paramToString(req.params.org_couchdb_user);
      const userName = orgCouchdbUser?.split(':')[1] ?? '';
      const message = authUtils.getAuthenticatedMessage(req.remote_user.name);
      debug('user authenticated message %o', message);
      res.status(HTTP_STATUS.OK);
      next({
        // 'npm owner' requires user info
        // TODO: we don't have the email
        name: userName,
        email: '',
        ok: message,
      });
    }
  );

  /**
 *  
 *  body example
 *  req.body = {
      _id: "org.couchdb.user:jjjj",
      name: "jjjj",
      password: "jjjj",
      type: "user",
      roles: [],
      date: "2022-07-08T15:51:04.002Z",
    }
 * 
 * @export
 * @param {Router} route
 * @param {Auth} auth
 * @param {Config} config
 */
  route.put(
    USER_API_ENDPOINTS.add_user,
    rateLimit(config?.userRateLimit),
    basicLoginAuth,
    function (req: $RequestExtend, res: Response, next: $NextFunctionVer): void {
      const { name, password } = req.body;
      debug('login or adduser');
      const remoteName = req?.remote_user?.name;

      const userName = reqUtils.paramToString(req.params.org_couchdb_user);
      if (!validationUtils.validateUserName(userName, name)) {
        return next(errorUtils.getBadRequest(API_ERROR.USERNAME_MISMATCH));
      }

      if (typeof remoteName !== 'undefined' && typeof name === 'string' && remoteName === name) {
        debug('login: no remote user detected');
        auth.authenticate(
          name,
          password,
          async function callbackAuthenticate(err, user): Promise<void> {
            if (err) {
              logger.trace(
                { name, err },
                'authenticating for user @{username} failed. Error: @{err.message}'
              );
              return next(errorUtils.getUnauthorized(API_ERROR.BAD_USERNAME_PASSWORD));
            }

            Promise.resolve(
              requireOtp(req, res, (otpError?: any) => {
                if (otpError) {
                  return next(otpError);
                }
                issueLoginToken(req, res, next, name, password, user as RemoteUser).catch(next);
              })
            ).catch(next);
          }
        );
      } else {
        debug('adduser: %o', name);
        if (
          validationUtils.validatePassword(password, config?.server?.passwordValidationRegex) ===
          false
        ) {
          debug('adduser: invalid password');

          return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.PASSWORD_SHORT));
        }

        auth.add_user(name, password, async function (err, user): Promise<void> {
          if (err) {
            if (err.status >= HTTP_STATUS.BAD_REQUEST && err.status < HTTP_STATUS.INTERNAL_ERROR) {
              debug('adduser: error on create user');
              // With npm registering is the same as logging in,
              // and npm accepts only an 409 error.
              // So, changing status code here.
              return next(
                errorUtils.getCode(err.status, err.message) || errorUtils.getConflict(err.message)
              );
            }
            return next(err);
          }

          try {
            const token =
              name && password
                ? await getApiToken(auth, config, user as RemoteUser, password)
                : undefined;
            if (token) {
              debug('adduser: new token %o', cryptoUtils.mask(token as string, 4));
            }
            if (!token) {
              return next(errorUtils.getUnauthorized());
            }

            req.remote_user = user;
            res.status(HTTP_STATUS.CREATED);
            res.set(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE);
            debug('adduser: user has been created');
            return next({
              ok: `user '${req.body.name}' created`,
              token,
            });
          } catch (error: any) {
            logger.error({ error: error.message }, 'adduser has failed: @{error}');
            return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
          }
        });
      }
    }
  );

  route.delete(
    USER_API_ENDPOINTS.user_token,
    function (req: $RequestExtend, res: Response, next: $NextFunctionVer): void {
      res.status(HTTP_STATUS.OK);
      next({
        ok: API_MESSAGE.LOGGED_OUT,
      });
    }
  );
}
