import buildDebug from 'debug';
import type { Request, Response, Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { API_ERROR, HEADERS, HTTP_STATUS, cryptoUtils, errorUtils } from '@verdaccio/core';
import { logger } from '@verdaccio/logger';
import { WebUrls, rateLimit } from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Config, JWTSignOptions, RemoteUser } from '@verdaccio/types';

import type { $NextFunctionVer } from '../../api/package';

const debug = buildDebug('verdaccio:web:api:user');

const WEB_LOGIN_SESSION_ID = 'web-login-sessionId';

/** Sign up from the web UI (`flags.createUser`). */
export default function createUserApi(
  route: Router,
  auth: Auth,
  config: Config,
  storage: Storage
): void {
  route.put(
    WebUrls.user_signup,
    rateLimit(config?.userRateLimit),
    function (req: Request, res: Response, next: $NextFunctionVer): void {
      const { name, password, email, sessionId } = req.body;
      debug('login or adduser');

      // TOOD: reuse with login.ts file
      if (typeof sessionId !== 'string' || sessionId.length !== 36) {
        debug('sessionId is invalid length: %o', sessionId.length);
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_INVALID));
      }

      if (!name || !password || !email) {
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.BAD_DATA));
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
          const tokens = await storage.readTokens({ user: sessionId });
          debug('tokens found for sessionId %o: %o', sessionId, tokens.length);
          if (tokens && tokens.length === 1 && tokens[0].key === WEB_LOGIN_SESSION_ID) {
            if (tokens[0].token.length === 0) {
              debug('waiting for authentication');
              // Poll again after short delay
              // TODO: make this configurable (default 5 seconds)
              res.status(HTTP_STATUS.ACCEPTED);
              res.set(HEADERS.RETRY_AFTER, '5');
              res.json({});
              return;
            }

            // session token can only be used once
            debug('deleting session token');
            await storage.deleteToken(sessionId, tokens[0].key);

            // Check if token has expired
            // TODO: make this configurable (default 2 minutes)
            const tokenCreatedDate = new Date(tokens[0].created);
            const minutesAgo = new Date(Date.now() - 2 * 60 * 1000);
            if (tokenCreatedDate < minutesAgo) {
              debug('session token expired');
              return next(errorUtils.getUnauthorized(API_ERROR.SESSION_TOKEN_EXPIRED));
            }

            debug('session token is valid, login successful');
            res.status(HTTP_STATUS.OK);
            res.json({ token: tokens[0].token });
            return;
          }

          // the UI stores this token as its web session: it must be the web
          // JWT the login endpoint issues, not the opaque npm API token
          if (name && password) {
            const jWTSignOptions: JWTSignOptions = config.security.web.sign;
            const token = await auth.jwtEncrypt(user as RemoteUser, jWTSignOptions);
            debug('adduser: new token %o', cryptoUtils.mask(token as string, 4));
            return next({ token, username: name });
          }
          return next(errorUtils.getUnauthorized());
        } catch (error: any) {
          logger.error({ error: error.message }, 'web signup has failed: @{error}');
          return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
        }
      });
    }
  );
}
