import { Router } from 'express';

import { logger } from '@verdaccio/logger';
import { WebUrlsNamespace, enforceGeneratedTokenMetadata, rateLimit } from '@verdaccio/middleware';

import { hasLogin, hasSearch } from '../web-utils';
import cachedPackagesApi from '../features/cached-packages';
import packageApi from './package';
import provenance from './provenance';
import readme from './readme';
import search from './search';
import sidebar from './sidebar';
import user from './user';

export default (auth, storage, config) => {
  const route = Router(); /* eslint new-cap: 0 */
  route.use(
    WebUrlsNamespace.data,
    rateLimit({
      windowMs: 2 * 60 * 1000, // 2  minutes
      max: 5000, // limit each IP to 1000 requests per windowMs
      ...config?.web?.rateLimit,
    })
  );
  // the API router skips these routes, so the token settings are checked here too
  route.use(enforceGeneratedTokenMetadata(storage, logger));
  const showCached = config.flags?.cachedPackages === true;
  route.use(
    WebUrlsNamespace.data,
    packageApi(storage, auth, config, showCached ? 'private' : undefined)
  );
  if (showCached) {
    route.use(WebUrlsNamespace.data, cachedPackagesApi(storage, auth, config));
  }
  if (hasSearch(config)) {
    route.use(WebUrlsNamespace.data, search(storage, auth));
  }
  route.use(WebUrlsNamespace.data, sidebar(config, storage, auth));
  route.use(WebUrlsNamespace.data, readme(storage, auth, config));
  route.use(WebUrlsNamespace.data, provenance(storage, auth, config));
  if (hasLogin(config)) {
    route.use(WebUrlsNamespace.sec, user(auth, config, storage));
  }
  return route;
};
