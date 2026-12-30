import buildDebug from 'debug';
import type { Request, Response } from 'express';
import { Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import type { VerdaccioError } from '@verdaccio/core';
import { API_ERROR, HEADERS, HTTP_STATUS, TOKEN_BEARER, errorUtils } from '@verdaccio/core';
import { logger } from '@verdaccio/logger';
import { WebUrls, rateLimit } from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Config, JWTSignOptions, RemoteUser } from '@verdaccio/types';

import changePasswordApi from '../features/change-password';
import createUserApi from '../features/create-user';
import type { $NextFunctionVer } from './package';

const debug = buildDebug('verdaccio:web:api:user');

function addUserAuthApi(auth: Auth, config: Config, storage: Storage): Router {
  const route = Router(); /* eslint new-cap: 0 */
  route.post(
    WebUrls.user_login,
    rateLimit(config?.userRateLimit),
    function (req: Request, res: Response, next: $NextFunctionVer): void {
      const { username, password } = req.body ?? {};
      if (typeof username !== 'string' || typeof password !== 'string') {
        return next(errorUtils.getBadRequest(API_ERROR.USERNAME_PASSWORD_REQUIRED));
      }
      debug('authenticate %o', username);
      auth.authenticate(
        username,
        password,
        async (err: VerdaccioError | null, user?: RemoteUser): Promise<void> => {
          if (err) {
            const errorCode = err.message ? HTTP_STATUS.UNAUTHORIZED : HTTP_STATUS.INTERNAL_ERROR;
            debug('error authenticate %o', errorCode);
            // Prevent the final middleware from adding WWW-Authenticate header,
            // which triggers the browser's native basic auth popup instead of
            // letting the WebUI handle the error in JavaScript.
            if (errorCode === HTTP_STATUS.UNAUTHORIZED) {
              res.set(HEADERS.WWW_AUTH, TOKEN_BEARER);
            }
            return next(errorUtils.getCode(errorCode, err.message));
          } else {
            req.remote_user = user as RemoteUser;
            const jWTSignOptions: JWTSignOptions = config.security.web.sign;
            res.set(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE);
            try {
              const token = await auth.jwtEncrypt(user as RemoteUser, jWTSignOptions);
              return next({ token, username: req.remote_user.name });
            } catch (error: any) {
              logger.error({ error: error.message }, 'web login has failed: @{error}');
              return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
            }
          }
        }
      );
    }
  );

  if (config?.flags?.createUser === true) {
    createUserApi(route, auth, config, storage);
  }

  if (config?.flags?.changePassword === true) {
    changePasswordApi(route, auth, config);
  }

  return route;
}

export default addUserAuthApi;
