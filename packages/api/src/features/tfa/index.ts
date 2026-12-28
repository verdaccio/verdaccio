import type { RequestHandler } from 'express';

import { type Auth, TfaStore } from '@verdaccio/auth';
import type { Storage } from '@verdaccio/store';
import type { Config, Logger } from '@verdaccio/types';

import { TfaProfile } from './profile';
import { assertTokenStoreSupport, requireOtp } from './require-otp';

/** What the routes use from two-factor authentication. */
export interface TwoFactor {
  /** Guards the operations on the account itself, such as minting tokens. */
  otpForAuth: RequestHandler;
  /** Same as `otpForAuth`, for the login request, where nobody is authenticated yet. */
  otpForLogin: RequestHandler;
  /** Guards publishing and other changes to packages. */
  otpForWrites: RequestHandler;
  /** Absent when `flags.tfa` is off. */
  profile?: TfaProfile;
}

/** Two-factor authentication (`flags.tfa`). With the flag off the guards let every request through. */
export function setupTwoFactor(
  auth: Auth,
  config: Config,
  storage: Storage,
  logger: Logger
): TwoFactor {
  // built once: without the flag nothing must reach the token store
  let tfaStore: TfaStore | undefined;
  if (config.flags?.tfa) {
    // refuse to start rather than answer 503 on every write later
    assertTokenStoreSupport(storage, logger);
    tfaStore = new TfaStore(storage, config.secret, logger);
  }

  return {
    otpForAuth: requireOtp({ tfaStore, scope: 'auth', logger }),
    // at login there is no authenticated user yet: the name is in the body
    otpForLogin: requireOtp({
      tfaStore,
      scope: 'auth',
      logger,
      getUsername: (req) => (typeof req.body?.name === 'string' ? req.body.name : undefined),
    }),
    otpForWrites: requireOtp({ tfaStore, scope: 'write', logger }),
    profile: tfaStore && new TfaProfile(tfaStore, auth, config, logger),
  };
}
