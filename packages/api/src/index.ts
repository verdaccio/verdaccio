import type { Router } from 'express';
import express from 'express';

import type { Auth } from '@verdaccio/auth';
import {
  WebUrlsNamespace,
  PACKAGE_API_ENDPOINTS,
  validatePackageVersionStatus,
  antiLoop,
  encodeScopePackage,
  enforceGeneratedTokenMetadata,
  makeURLrelative,
  match,
  registerBodyParser,
  validateName,
  validatePackage,
} from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Config, Logger } from '@verdaccio/types';

import distTags from './dist-tags';
import signatures from './features/signatures';
import stage from './features/stage';
import { setupTwoFactor } from './features/tfa';
import webLogin from './features/web-login';
import pkg from './package';
import packageVersionStatus from './package-version-status';
import ping from './ping';
import publish from './publish';
import search from './search';
import user from './user';
import profile from './v1/profile';
import v1Search from './v1/search';
import token from './v1/token';
import whoami from './whoami';

export default function (config: Config, auth: Auth, storage: Storage, logger: Logger): Router {
  /* eslint new-cap:off */
  const app = express.Router();

  // validate all of these params as a package name
  // this might be too harsh, so ask if it causes trouble
  app.param('package', validatePackage);
  app.param('filename', validateName);
  app.param('tag', validateName);
  app.param('version', validateName);
  app.param('revision', validateName);
  app.param('token', validateName);

  // Express route parameter names must be valid JavaScript identifiers, which means
  // they cannot start with a hyphen (-) or contain special characters like dots (.)
  app.param('_rev', match(/^-rev$/));
  app.param('org_couchdb_user', match(/^org\.couchdb\.user:/));

  // Body parser must be registered before JWT middleware which pauses/resumes the stream
  registerBodyParser(app, config);

  app.use(WebUrlsNamespace.endpoints, (_req, _res, next) => next('router'));

  app.get(PACKAGE_API_ENDPOINTS.version_status, validatePackageVersionStatus);

  // Avoid executing JWT twice when the parent app already registered the JWT middleware
  const apiJwtMiddleware = auth.apiJWTmiddleware();
  app.use((req, res, next) => {
    const remoteUser = (req as any).remote_user ?? (res.locals as any).remote_user;
    if (remoteUser) {
      return next();
    }
    return apiJwtMiddleware(req, res, next);
  });

  const twoFactor = setupTwoFactor(auth, config, storage, logger);

  app.use(enforceGeneratedTokenMetadata(storage, logger));
  app.use(antiLoop(config));
  app.use(makeURLrelative);
  // encode / in a scoped package name to be matched as a single parameter in routes
  app.use(encodeScopePackage);
  // for "npm whoami"
  whoami(app);
  profile(app, auth, config, twoFactor);
  search(app, logger);
  user(app, auth, config, logger, twoFactor.otpForLogin);
  distTags(app, auth, storage, logger, twoFactor.otpForWrites);
  publish(app, auth, storage, config, logger, twoFactor.otpForWrites);
  ping(app);
  v1Search(app, auth, storage, config, logger);
  token(app, auth, storage, config, logger, twoFactor.otpForAuth);
  if (config.flags?.signatures) {
    signatures(app, auth, storage, logger);
  }
  // must stay before pkg(): its '/:package{/:version}' route would otherwise
  // swallow GET /-/stage
  if (config.flags?.stage) {
    stage(app, auth, storage, config, logger, twoFactor.otpForWrites);
  }
  packageVersionStatus(app, auth, storage);
  pkg(app, auth, storage, logger);
  if (config.flags?.webLogin) {
    webLogin(app, auth, storage, config, logger);
  }
  return app;
}
