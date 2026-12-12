import buildDebug from 'debug';
import { Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { createAnonymousRemoteUser } from '@verdaccio/config';
import { logger } from '@verdaccio/logger';
import {
  $NextFunctionVer,
  $RequestExtend,
  $ResponseExtend,
  WebUrls,
  getRequestOptions,
} from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import { getLocalRegistryTarballUri } from '@verdaccio/tarball';
import type { Config, RemoteUser, Version } from '@verdaccio/types';

import { formatAuthor, generateGravatarUrl } from '../author-utils';
import { hasLogin, sortByName, sortByTime } from '../web-utils';

export { $RequestExtend, $ResponseExtend, $NextFunctionVer }; // Was required by other packages

const getField = (field = 'name') => {
  return field === 'name' || field === 'time' ? field : 'name';
};

const getOrder = (order = 'asc') => {
  return order === 'asc';
};

const debug = buildDebug('verdaccio:web:api:package');

export function canAccess(auth: Auth, name: string, user: RemoteUser): Promise<boolean> {
  return new Promise((resolve) => {
    auth.allow_access({ packageName: name }, user, (err, allowed) => resolve(!err && !!allowed));
  });
}

export async function visiblePackages(
  storage: Storage,
  auth: Auth,
  config: Config,
  remoteUser: RemoteUser,
  requestOptions: ReturnType<typeof getRequestOptions>,
  signal?: AbortSignal,
  limit = Infinity
): Promise<Version[]> {
  const packages = await storage.getLocalDatabase(signal);
  const permissions: Version[] = [];
  const order = getOrder(config.web?.sort_packages);
  const packagesToProcess =
    getField(config.web?.sort_field) === 'name'
      ? sortByName(packages, order)
      : sortByTime(packages, order);
  debug('process packages %o', packagesToProcess.length);
  for (const pkg of packagesToProcess) {
    signal?.throwIfAborted();
    if (permissions.length >= limit) break;
    try {
      if (!(await canAccess(auth, pkg.name, remoteUser))) continue;
      const author = formatAuthor(pkg.author);
      const pkgCopy = { ...pkg, author };
      if (config.web) {
        author.avatar = generateGravatarUrl(author.email, config.web.gravatar);
      }
      if (pkg.dist?.tarball) {
        pkgCopy.dist = {
          ...pkg.dist,
          tarball: getLocalRegistryTarballUri(
            pkg.dist.tarball,
            pkg.name,
            requestOptions,
            config?.url_prefix
          ),
        };
      }
      permissions.push(pkgCopy);
    } catch (err: any) {
      debug('process packages error %o', err);
      logger.error(
        { name: pkg.name, error: err },
        'permission process for @{name} has failed: @{error}'
      );
      throw err;
    }
  }

  debug('allowed %o packages', permissions.length);
  return permissions;
}

function addPackageWebApi(storage: Storage, auth: Auth, config: Config): Router {
  const pkgRouter = Router();
  // Get list of all visible package
  pkgRouter.get(
    WebUrls.packages_all,
    async function (
      req: $RequestExtend,
      res: $ResponseExtend,
      next: $NextFunctionVer
    ): Promise<void> {
      debug('hit package web api %o');

      try {
        const user = hasLogin(config) ? req.remote_user : createAnonymousRemoteUser();
        next(await visiblePackages(storage, auth, config, user, getRequestOptions(req)));
      } catch (error: any) {
        next(error);
      }
    }
  );

  return pkgRouter;
}

export default addPackageWebApi;
