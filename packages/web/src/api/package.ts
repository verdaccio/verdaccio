import buildDebug from 'debug';
import { Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { logger } from '@verdaccio/logger';
import {
  type $NextFunctionVer,
  type $RequestExtend,
  type $ResponseExtend,
  WebUrls,
} from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Config, Version } from '@verdaccio/types';

import { sortByName, sortByTime } from '../web-utils';
import { packageList } from './package-list';

export type { $RequestExtend, $ResponseExtend, $NextFunctionVer };

const getField = (field = 'name') => {
  return field === 'name' || field === 'time' ? field : 'name';
};

const getOrder = (order = 'asc') => {
  return order === 'asc';
};

const debug = buildDebug('verdaccio:web:api:package');

/** Lists locally published packages in the configured sort order. Supplying an origin labels each visible row. */
function addPackageWebApi(storage: Storage, auth: Auth, config: Config, origin?: string): Router {
  const pkgRouter = Router();

  // Get list of all visible package
  pkgRouter.get(
    WebUrls.packages_all,
    async function (
      req: $RequestExtend,
      _res: $ResponseExtend,
      next: $NextFunctionVer
    ): Promise<void> {
      debug('hit package web api %o');

      try {
        const localPackages: Version[] = await storage.getLocalDatabase();

        const field = getField(config?.web?.sort_field);
        const order = getOrder(config?.web?.sort_packages);
        debug('order by %o %o', field, order);
        const { canAccess, format } = packageList(req, auth, config);
        const pkgs: Version[] = [];
        for (const pkg of localPackages) {
          try {
            if (await canAccess(pkg.name)) {
              pkgs.push(format(pkg, origin));
            }
          } catch (error) {
            logger.error(
              { name: pkg.name, error },
              'permission process for @{name} has failed: @{error}'
            );
            throw error;
          }
        }
        if (field === 'name') next(sortByName(pkgs, order));
        else next(sortByTime(pkgs, order));
      } catch (error: any) {
        next(error);
      }
    }
  );

  return pkgRouter;
}

export default addPackageWebApi;
