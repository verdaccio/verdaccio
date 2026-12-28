import buildDebug from 'debug';
import { Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { HEADERS } from '@verdaccio/core';
import { logger } from '@verdaccio/logger';
import {
  type $NextFunctionVer,
  type $RequestExtend,
  type $ResponseExtend,
  WebUrls,
} from '@verdaccio/middleware';
import { type PackageSummary, type Storage, indexAfter } from '@verdaccio/store';
import type { Config } from '@verdaccio/types';

import { packageList } from '../../api/package-list';
import { cachedCursor } from './cursor';

const debug = buildDebug('verdaccio:web:api:cached-packages');

const CACHED_PAGE_DEFAULT_LIMIT = 50;
const CACHED_PAGE_MAX_LIMIT = 100;
// Each access check can call a remote plugin, even for an empty page.
const CACHED_PAGE_SCAN_BUDGET = 200;

/** Defaults invalid or nonpositive limits to 50 and caps each page at 100 packages. */
const parseLimit = (value: unknown): number => {
  const parsed = Number.parseInt(String(value ?? ''), 10);
  return Number.isNaN(parsed) || parsed <= 0
    ? CACHED_PAGE_DEFAULT_LIMIT
    : Math.min(parsed, CACHED_PAGE_MAX_LIMIT);
};

/** Mounts the cached list and starts indexing names in the background. Manifest reads wait for an authorized request. */
export default function cachedPackagesApi(storage: Storage, auth: Auth, config: Config): Router {
  const router = Router();
  const cursor = cachedCursor(config.secret);
  // Start just the name scan. An early request shares it and a failed scan can be retried.
  void storage.getCachedPackageNames().catch((err) => {
    logger.warn({ err }, 'could not initialize cached package names: @{err.message}');
  });
  router.get(
    `${WebUrls.packages_all}/cached`,
    /** Scans at most 200 names after the cursor. An empty page can still have a continuation. */
    async function (
      req: $RequestExtend,
      res: $ResponseExtend,
      next: $NextFunctionVer
    ): Promise<void> {
      // the list depends on who asks for it
      res.set(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE);
      try {
        const limit = parseLimit(req.query.limit);
        const after =
          typeof req.query.after === 'string' && req.query.after !== ''
            ? cursor.decode(req.query.after)
            : '';
        const names = await storage.getCachedPackageNames();
        const start = indexAfter(names, after);
        const end = Math.min(names.length, start + CACHED_PAGE_SCAN_BUDGET);
        const { canAccess, format } = packageList(req, auth, config);
        const packages: PackageSummary[] = [];
        let scanned = start;
        while (scanned < end && packages.length < limit) {
          const name = names[scanned++];
          if (await canAccess(name)) {
            const [summary] = await storage.getCachedPackagesSummaries([name]);
            if (summary?.name === name) {
              packages.push(format(summary, 'cached'));
            }
          }
        }
        debug('cached packages page: %o of %o names', packages.length, names.length);
        // a package published or removed here while the page was built is no longer a cached one
        const current = await storage.getCachedPackageNames();
        const listed = packages.filter(
          ({ name }) => current[indexAfter(current, name) - 1] === name
        );
        next({
          packages: listed,
          next: scanned < names.length ? cursor.encode(names[scanned - 1]) : null,
        });
      } catch (error: any) {
        next(error);
      }
    }
  );

  return router;
}
