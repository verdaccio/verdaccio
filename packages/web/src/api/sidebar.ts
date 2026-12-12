import buildDebug from 'debug';
import { Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { DIST_TAGS, HTTP_STATUS, pkgUtils } from '@verdaccio/core';
import {
  $NextFunctionVer,
  $RequestExtend,
  $ResponseExtend,
  WebUrls,
  getRequestOptions,
} from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import { convertDistRemoteToLocalTarballUrls } from '@verdaccio/tarball';
import type { Config, Manifest, WebManifest } from '@verdaccio/types';

import { addGravatarSupport, formatAuthor } from '../author-utils';
import { deleteProperties, resolveVersion } from '../web-utils';
import { scopedPackageAccess } from './scoped-access';

export { $RequestExtend, $ResponseExtend, $NextFunctionVer }; // Was required by other packages

const debug = buildDebug('verdaccio:web:api:sidebar');

export function getSidebar(
  info: Manifest,
  config: Config,
  requestOptions: ReturnType<typeof getRequestOptions>,
  requestedVersion?: string
): WebManifest | undefined {
  let sideBarInfo: WebManifest = convertDistRemoteToLocalTarballUrls(
    { ...info, versions: { ...info.versions } },
    requestOptions,
    config.url_prefix
  );
  const { versions } = sideBarInfo;
  let version: string | undefined = requestedVersion ?? info[DIST_TAGS]?.latest;
  if (!version || !Object.hasOwn(versions, version)) {
    // Partial manifests may lack a valid latest tag. Prefer the highest semver.
    const keys = Object.keys(versions);
    version = pkgUtils.semverSort(keys).pop() ?? keys.pop();
  }
  if (!version) return;
  const selected = structuredClone(versions[version]);
  selected.author = formatAuthor(selected.author);
  versions[version] = selected;
  sideBarInfo.latest = selected;
  sideBarInfo = deleteProperties(['readme', '_attachments', '_rev', 'name'], sideBarInfo);
  return config.web
    ? addGravatarSupport(sideBarInfo, config.web.gravatar)
    : addGravatarSupport(sideBarInfo);
}

function addSidebarWebApi(config: Config, storage: Storage, auth: Auth): Router {
  debug('initialized sidebar web api');
  const router = Router(); /* eslint new-cap: 0 */
  // Get package sidebar
  router.get(
    [WebUrls.sidebar_scopped_package, WebUrls.sidebar_package],
    scopedPackageAccess(auth, config),
    async function (
      req: $RequestExtend,
      res: $ResponseExtend,
      next: $NextFunctionVer
    ): Promise<void> {
      const name = (req as $RequestExtend & { scopedPackageName: string }).scopedPackageName;
      const requestOptions = getRequestOptions(req);
      try {
        const info = (await storage.getPackageByOptions({
          name,
          uplinksLook: true,
          keepUpLinkData: true,
          requestOptions,
        })) as Manifest;
        const { v } = req.query;
        // `v` may be a version or a dist-tag; anything else is a 404
        let requestedVersion: string | undefined;
        if (typeof v === 'string') {
          requestedVersion = resolveVersion(info, v);
          if (!requestedVersion) {
            debug('version %o not found for %o', v, name);
            res.status(HTTP_STATUS.NOT_FOUND);
            res.end();
            return;
          }
        }
        const sidebar = getSidebar(info, config, requestOptions, requestedVersion);
        if (!sidebar) {
          res.status(HTTP_STATUS.NOT_FOUND).end();
          return;
        }
        next(sidebar);
      } catch {
        res.status(HTTP_STATUS.NOT_FOUND);
        res.end();
      }
    }
  );

  return router;
}

export default addSidebarWebApi;
