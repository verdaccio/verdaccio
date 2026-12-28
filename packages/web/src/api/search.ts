import buildDebug from 'debug';
import { Router } from 'express';
import { URLSearchParams } from 'node:url';

import type { Auth } from '@verdaccio/auth';
import { errorUtils, reqUtils } from '@verdaccio/core';
import type { searchUtils } from '@verdaccio/core';
import { WebUrls } from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Manifest } from '@verdaccio/types';

import type { $NextFunctionVer, $RequestExtend, $ResponseExtend } from './package';

const debug = buildDebug('verdaccio:web:api:search');

function checkAccess(pkg: any, auth: any, remoteUser): Promise<Manifest | null> {
  return new Promise((resolve, reject) => {
    auth.allow_access({ packageName: pkg?.package?.name }, remoteUser, function (err, allowed) {
      if (err) {
        if (err.status && String(err.status).match(/^4\d\d$/)) {
          // auth plugin returns 4xx user error,
          // that's equivalent of !allowed basically
          return resolve(null);
        } else {
          reject(err);
        }
      } else {
        return resolve(allowed ? pkg : null);
      }
    });
  });
}

function addSearchWebApi(storage: Storage, auth: Auth): Router {
  const router = Router(); /* eslint new-cap: 0 */
  router.get(
    WebUrls.search,
    async function (
      req: $RequestExtend,
      res: $ResponseExtend,
      next: $NextFunctionVer
    ): Promise<void> {
      if (res.destroyed) {
        debug('search web skipped, the client is already gone');
        return;
      }
      const abort = new AbortController();
      const { promise: cancelled, reject: cancel } = Promise.withResolvers<never>();
      const onClientClose = (): void => {
        debug('search web aborted');
        abort.abort(new Error('search client disconnected'));
        cancel(abort.signal.reason);
      };
      res.on('close', onClientClose);
      try {
        const text = reqUtils.paramToString(req.params.anything);
        // These values are declared as optimal by npm cli
        // FUTURE: could be overwritten by ui settings.
        const size = 20;
        const from = 0;
        const query: searchUtils.SearchQuery = {
          from: 0,
          maintenance: 0.5,
          popularity: 0.98,
          quality: 0.65,
          size: 20,
          text,
        };
        // @ts-ignore
        const urlParams = new URLSearchParams(query);
        debug('search web init');
        // storage and auth plugins cannot be interrupted, so stop waiting for them instead
        const data = await Promise.race([
          storage.search({
            query,
            url: `/-/v1/search?${urlParams.toString()}`,
            abort,
          }),
          cancelled,
        ]);
        const checkAccessPromises = await Promise.race([
          Promise.all(
            data.map((pkgItem) => {
              return checkAccess(pkgItem, auth, req.remote_user);
            })
          ),
          cancelled,
        ]);

        const final = checkAccessPromises
          .filter((i): i is Manifest => i !== null)
          .slice(from, size);

        next(final);
      } catch (err: any) {
        if (abort.signal.aborted) {
          return;
        }
        next(errorUtils.getInternalError(err.message));
      } finally {
        res.off('close', onClientClose);
      }
    }
  );
  return router;
}

export default addSearchWebApi;
