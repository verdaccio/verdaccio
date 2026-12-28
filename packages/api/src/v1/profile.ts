import type { Response, Router } from 'express';

import type { Auth, TfaStatus } from '@verdaccio/auth';
import {
  API_ERROR,
  APP_ERROR,
  HTTP_STATUS,
  SUPPORT_ERRORS,
  errorUtils,
  validationUtils,
} from '@verdaccio/core';
import { PROFILE_API_ENDPOINTS, rateLimit } from '@verdaccio/middleware';
import type { Config } from '@verdaccio/types';

import type { $NextFunctionVer, $RequestExtend } from '../../types/custom';
import type { TwoFactor } from '../features/tfa';

export interface Profile {
  /**
   * `false` when two-factor is off, otherwise the mode and whether enrolment is
   * still half-finished. `npm profile` reads `tfa.mode` and `tfa.pending`.
   */
  tfa: TfaStatus;
  name: string;
  email: string;
  email_verified: boolean;
  created: string;
  updated: string;
  cidr_whitelist: string[] | null;
  fullname: string;
}

export default function (route: Router, auth: Auth, config: Config, twoFactor: TwoFactor): void {
  function buildProfile(name: string, tfa: TfaStatus = false): Profile {
    return {
      tfa,
      name,
      email: '',
      email_verified: false,
      created: '',
      updated: '',
      cidr_whitelist: null,
      fullname: '',
    };
  }

  route.get(
    PROFILE_API_ENDPOINTS.get_profile,
    rateLimit(config?.userRateLimit),
    async function (req: $RequestExtend, res: Response, next: $NextFunctionVer): Promise<void> {
      const { name } = req.remote_user;
      if (name == null) {
        res.status(HTTP_STATUS.UNAUTHORIZED);
        return next({
          message: API_ERROR.MUST_BE_LOGGED,
        });
      }

      try {
        const tfa = (await twoFactor.profile?.status(name)) ?? false;
        return next(buildProfile(name, tfa));
      } catch (err) {
        return next(err);
      }
    }
  );

  route.post(
    PROFILE_API_ENDPOINTS.get_profile,
    rateLimit(config?.userRateLimit),
    // Turning two-factor off, switching its mode or changing the password are
    // exactly the operations a stolen session must not be able to perform on
    // its own. The middleware stays quiet while enrolment is pending, so the
    // three steps of `npm profile enable-2fa` are unaffected; `otplease` in the
    // CLI answers the challenge on the ones that follow.
    twoFactor.otpForAuth,
    function (req: $RequestExtend, res: Response, next: $NextFunctionVer): void {
      if (req.remote_user.name == null) {
        res.status(HTTP_STATUS.UNAUTHORIZED);
        return next({
          message: API_ERROR.MUST_BE_LOGGED,
        });
      }

      const { password, tfa } = req.body;
      const { name } = req.remote_user;

      if (password != null) {
        if (
          validationUtils.validatePassword(
            password.new,
            config?.server?.passwordValidationRegex
          ) === false
        ) {
          /* eslint new-cap:off */
          return next(errorUtils.getCode(HTTP_STATUS.UNAUTHORIZED, API_ERROR.PASSWORD_SHORT));
        }

        if (typeof password.old !== 'string' || password.old.length === 0) {
          return next(errorUtils.getBadRequest('old password is required'));
        }

        auth.changePassword(
          name,
          password.old,
          password.new,
          (err, isUpdated): $NextFunctionVer => {
            if (err !== null) {
              return next(errorUtils.getForbidden(err.message));
            }

            if (isUpdated) {
              return next(buildProfile(req.remote_user.name));
            }
            return next(errorUtils.getInternalError(API_ERROR.INTERNAL_SERVER_ERROR));
          }
        );
      } else if (tfa != null) {
        if (!twoFactor.profile) {
          return next(
            errorUtils.getCode(HTTP_STATUS.SERVICE_UNAVAILABLE, SUPPORT_ERRORS.TFA_DISABLED)
          );
        }
        twoFactor.profile
          .update(name, tfa)
          .then((answer) => next(answer ?? buildProfile(name)))
          .catch(next);
      } else {
        return next(errorUtils.getCode(HTTP_STATUS.INTERNAL_ERROR, APP_ERROR.PROFILE_ERROR));
      }
    }
  );
}
