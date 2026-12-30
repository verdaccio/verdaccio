import buildDebug from 'debug';
import type { Response, Router } from 'express';
import { randomUUID } from 'node:crypto';

import type { Auth } from '@verdaccio/auth';
import { getApiToken } from '@verdaccio/auth';
import { createRemoteUser } from '@verdaccio/config';
import { API_ERROR, HEADERS, HTTP_STATUS, authUtils, errorUtils, reqUtils } from '@verdaccio/core';
import { LOGIN_API_ENDPOINTS, rateLimit } from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Config, Logger } from '@verdaccio/types';

import type { $NextFunctionVer, $RequestExtend } from '../../../types/custom';

const debug = buildDebug('verdaccio:api:login');

const WEB_LOGIN_SESSION_ID = 'web-login-sessionId';

// https://github.com/npm/npm-profile/blob/main/lib/index.js
export default function (
  route: Router,
  auth: Auth,
  storage: Storage,
  config: Config,
  logger: Logger
): void {
  route.post(
    LOGIN_API_ENDPOINTS.login,
    rateLimit(config?.userRateLimit),
    async function (req: $RequestExtend, res: Response): Promise<void> {
      // create new login session (without token)
      const sessionId = randomUUID();
      debug('creating login session %o', sessionId);

      await storage.saveToken({
        user: sessionId,
        token: '',
        key: WEB_LOGIN_SESSION_ID,
        readonly: false,
        created: new Date().getTime(),
      });

      res.status(HTTP_STATUS.OK);

      // Assuming Web UI is running on the same address as API
      const protocol = req.protocol;
      const host = req.hostname;
      const port = req.socket.localPort;

      const loginUrl = `${protocol}://${host}:${port}/-/web/login?next=${LOGIN_API_ENDPOINTS.login_cli}/${sessionId}`;
      const doneUrl = `${protocol}://${host}:${port}${LOGIN_API_ENDPOINTS.login_done}/${sessionId}`;
      debug('loginUrl: %o', loginUrl);
      debug('doneUrl: %o', doneUrl);

      res.json({
        loginUrl,
        doneUrl,
      });
    }
  );

  route.get(
    LOGIN_API_ENDPOINTS.login_done_session,
    rateLimit(config?.userRateLimit),
    async function (req: $RequestExtend, res: Response, next: $NextFunctionVer): Promise<void> {
      const sessionId = reqUtils.paramToString(req.params.sessionId);
      debug('polling login session %o', sessionId);

      if (!sessionId) {
        debug('sessionId is missing');
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_REQUIRED));
      }
      if (sessionId.length !== 36) {
        debug('sessionId is invalid length: %o', sessionId.length);
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_INVALID));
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
          } else {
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
          }
        } else {
          return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_INVALID));
        }
      } catch (error: any) {
        logger.error({ error: error.msg }, 'token list has failed: @{error}');
        return next(errorUtils.getCode(HTTP_STATUS.INTERNAL_ERROR, error.message));
      }
    }
  );

  route.post(
    LOGIN_API_ENDPOINTS.login_cli_session,
    rateLimit(config?.userRateLimit),
    async function (req: $RequestExtend, res: Response, next: $NextFunctionVer): Promise<void> {
      const { username, password } = req.body ?? {};
      const sessionId = reqUtils.paramToString(req.params.sessionId);
      debug('authenticating login session %o for user %o', sessionId, username);

      if (!sessionId) {
        debug('sessionId is missing');
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_REQUIRED));
      }
      if (sessionId.length !== 36) {
        debug('sessionId is invalid length: %o', sessionId.length);
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_INVALID));
      }

      try {
        const sessions = await storage.readTokens({ user: sessionId });
        const isPending =
          sessions.length === 1 &&
          sessions[0].key === WEB_LOGIN_SESSION_ID &&
          sessions[0].token.length === 0;
        if (!isPending) {
          debug('no pending login session %o', sessionId);
          return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, API_ERROR.SESSION_ID_INVALID));
        }
      } catch (error: any) {
        logger.error({ error: error.message }, 'reading the login session has failed: @{error}');
        return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
      }

      if (typeof username !== 'string' || typeof password !== 'string') {
        return next(errorUtils.getBadRequest(API_ERROR.USERNAME_PASSWORD_REQUIRED));
      }

      auth.authenticate(
        username,
        password,
        async function callbackAuthenticate(err, user): Promise<void> {
          if (err) {
            logger.trace(
              { username, err },
              'authenticating for user @{username} failed. Error: @{err.message}'
            );
            return next(errorUtils.getCode(HTTP_STATUS.UNAUTHORIZED, err.message));
          }

          try {
            const remoteUser = createRemoteUser(username, user?.groups || []);
            const token = await getApiToken(auth, config, remoteUser, password);

            if (!token) {
              return next(errorUtils.getUnauthorized());
            }

            // Replace login session with token (to be picked up by the "done" endpoint)
            debug('saving token for sessionId %o', sessionId);
            await storage.deleteToken(sessionId, WEB_LOGIN_SESSION_ID);
            await storage.saveToken({
              user: sessionId,
              token,
              key: WEB_LOGIN_SESSION_ID,
              readonly: false,
              created: new Date().getTime(),
            });

            const message = authUtils.getAuthenticatedMessage(remoteUser.name ?? '');

            res.status(HTTP_STATUS.CREATED);
            res.set(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE);
            res.json({ ok: message, token });
          } catch (error: any) {
            logger.error({ error: error.message }, 'web login has failed: @{error}');
            return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
          }
        }
      );
    }
  );
}
