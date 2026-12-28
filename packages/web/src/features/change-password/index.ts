import type { Request, Response, Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { API_ERROR, APP_ERROR, HTTP_STATUS, errorUtils, validationUtils } from '@verdaccio/core';
import { WebUrls, rateLimit } from '@verdaccio/middleware';
import type { Config } from '@verdaccio/types';

import type { $NextFunctionVer } from '../../api/package';

/** Change of password from the web UI (`flags.changePassword`). */
export default function changePasswordApi(route: Router, auth: Auth, config: Config): void {
  route.put(
    WebUrls.reset_password,
    rateLimit(config?.userRateLimit),
    function (req: Request, res: Response, next: $NextFunctionVer): void {
      if (req.remote_user.name == null) {
        res.status(HTTP_STATUS.UNAUTHORIZED);
        return next({
          // FUTURE: update to a more meaningful message
          message: API_ERROR.MUST_BE_LOGGED,
        });
      }

      const password = req.body?.password;
      const { name } = req.remote_user;

      // Existing passwords may predate the current password policy.
      if (
        validationUtils.validatePassword(password?.old, /^/) === false ||
        validationUtils.validatePassword(password?.new, config?.server?.passwordValidationRegex) ===
          false
      ) {
        return next(errorUtils.getCode(HTTP_STATUS.BAD_REQUEST, APP_ERROR.PASSWORD_VALIDATION));
      }

      auth.changePassword(name as string, password.old, password.new, (err, isUpdated): void => {
        if (
          err?.status === HTTP_STATUS.BAD_REQUEST &&
          err.message === API_ERROR.INVALID_OLD_PASSWORD
        ) {
          return next(errorUtils.getBadRequest(API_ERROR.INVALID_OLD_PASSWORD));
        }
        if (err == null && isUpdated) {
          next({
            ok: true,
          });
        } else {
          return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
        }
      });
    }
  );
}
