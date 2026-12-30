import type { Auth, TfaMode, TfaStatus, TfaStore } from '@verdaccio/auth';
import { API_ERROR, errorUtils } from '@verdaccio/core';
import type { Config, Logger } from '@verdaccio/types';

const TFA_MODES: TfaMode[] = ['auth-only', 'auth-and-writes'];

/** The two-factor part of the user profile (`npm profile`). */
export class TfaProfile {
  public constructor(
    private readonly store: TfaStore,
    private readonly auth: Auth,
    private readonly config: Config,
    private readonly logger: Logger
  ) {}

  /** The `tfa` value of the profile. */
  public status(name: string): Promise<TfaStatus> {
    return this.store.status(name);
  }

  /**
   * The `tfa` body of `POST /-/npm/v1/user`, in the three shapes `npm profile`
   * sends:
   *
   *   { mode, password }              start enrolment  -> { tfa: 'otpauth://...' }
   *   [ '123456' ]                    finish enrolment -> { tfa: [recovery codes] }
   *   { mode: 'disable', password }   turn it off      -> the profile
   *
   * Step two must answer with a plain string: the CLI checks
   * `/^otpauth:[/][/]/` and aborts otherwise. Step three must answer with an
   * array, which the CLI prints as the recovery codes.
   *
   * @returns the answer, or `null` when two-factor was turned off and the caller
   *   must answer with the profile
   */
  public async update(name: string, tfa: any): Promise<{ tfa: string | string[] } | null> {
    // finish enrolment: `{ tfa: ['123456'] }`
    if (Array.isArray(tfa)) {
      const [code] = tfa;
      const recoveryCodes = await this.store.completeEnrolment(name, String(code ?? ''));
      if (!recoveryCodes) {
        throw errorUtils.getUnauthorized('invalid one-time password');
      }
      return { tfa: recoveryCodes };
    }

    if (typeof tfa !== 'object' || tfa === null) {
      throw errorUtils.getBadRequest('unsupported two-factor payload');
    }

    const { mode, password } = tfa;
    if (!(await this.verifyPassword(name, password))) {
      throw errorUtils.getUnauthorized(API_ERROR.BAD_USERNAME_PASSWORD);
    }

    if (mode === 'disable') {
      await this.store.disable(name);
      this.logger.info({ name }, 'two-factor authentication disabled for @{name}');
      return null;
    }

    if (TFA_MODES.includes(mode) === false) {
      throw errorUtils.getBadRequest(`two-factor mode must be one of ${TFA_MODES.join(', ')}`);
    }

    const { otpauthUrl } = await this.store.beginEnrolment(
      name,
      mode,
      this.config.web?.title ?? 'Verdaccio'
    );
    this.logger.info({ name, mode }, 'two-factor enrolment started for @{name} in mode @{mode}');
    return { tfa: otpauthUrl };
  }

  /** Promisified `auth.authenticate`, used to re-check the password. */
  private verifyPassword(username: string, password: unknown): Promise<boolean> {
    if (typeof password !== 'string' || password.length === 0) {
      return Promise.resolve(false);
    }
    return new Promise((resolve) => {
      this.auth.authenticate(username, password, (err) => resolve(!err));
    });
  }
}
