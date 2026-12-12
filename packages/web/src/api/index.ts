import { Router } from 'express';

import { WebUrlsNamespace, rateLimit } from '@verdaccio/middleware';

import { hasLogin, hasSearch } from '../web-utils';
import packageApi from './package';
import provenance from './provenance';
import readme from './readme';
import search from './search';
import sidebar from './sidebar';
import user from './user';

export function webDataLimit(config) {
  return rateLimit({
    windowMs: 2 * 60 * 1000, // 2  minutes
    max: 5000,
    ...config?.web?.rateLimit,
  });
}

export default (auth, storage, config) => {
  const route = Router(); /* eslint new-cap: 0 */
  route.use(WebUrlsNamespace.data, webDataLimit(config));
  route.use(WebUrlsNamespace.data, packageApi(storage, auth, config));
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
