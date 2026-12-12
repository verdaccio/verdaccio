import buildDebug from 'debug';
import { Router } from 'express';

import type { Auth } from '@verdaccio/auth';
import { DIST_TAGS, HEADERS, HEADER_TYPE, HTTP_STATUS } from '@verdaccio/core';
import {
  $NextFunctionVer,
  $RequestExtend,
  $ResponseExtend,
  WebUrls,
  getRequestOptions,
} from '@verdaccio/middleware';
import type { Storage } from '@verdaccio/store';
import type { Config, Manifest } from '@verdaccio/types';

import { isVersionValid, resolveVersion } from '../web-utils';
import { scopedPackageAccess } from './scoped-access';

export { $RequestExtend, $ResponseExtend, $NextFunctionVer }; // Was required by other packages

export const NOT_README_FOUND = 'ERROR: No README data found!';

const debug = buildDebug('verdaccio:web:api:readme');

const getReadme = (readme) => {
  if (typeof readme === 'string' && readme.length === 0) {
    return NOT_README_FOUND;
  }
  if (typeof readme !== 'string') {
    return NOT_README_FOUND;
  } else {
    return readme;
  }
};

const getReadmeFromManifest = (manifest: Manifest, v?: any): string | undefined => {
  let id;
  let readme;
  if (typeof v === 'string' && isVersionValid(manifest, v)) {
    id = 'version';
    readme = manifest.versions[v].readme;
  }
  if (!readme && isVersionValid(manifest, manifest[DIST_TAGS]?.latest)) {
    id = 'latest';
    readme = manifest.versions[manifest[DIST_TAGS].latest].readme;
  }
  if (!readme && manifest.readme) {
    id = 'root';
    readme = manifest.readme;
  }
  debug('readme: %o %o', v, id);
  return readme;
};

// Experimental (`flags.tarballMetadata`): when the manifest has no README for the version,
// read it from that version's tarball before falling back to the latest or root README.
const getTarballReadme = async (
  storage: Storage,
  config: Config,
  manifest: Manifest,
  requestedVersion?: string
): Promise<string | undefined> => {
  const version = requestedVersion ?? manifest[DIST_TAGS]?.latest;
  if (!config.flags?.tarballMetadata || !version || !isVersionValid(manifest, version)) {
    return undefined;
  }
  const isLatest = version === manifest[DIST_TAGS]?.latest;
  const ownReadme = manifest.versions[version].readme || (isLatest ? manifest.readme : undefined);
  if (ownReadme) {
    return ownReadme;
  }
  return storage.getTarballReadme(manifest.name, manifest.versions[version]);
};

export async function getPackageReadme(
  storage: Storage,
  config: Config,
  manifest: Manifest,
  requestedVersion?: string
) {
  const readme =
    (await getTarballReadme(storage, config, manifest, requestedVersion)) ??
    getReadmeFromManifest(manifest, requestedVersion);
  return getReadme(readme);
}

function addReadmeWebApi(storage: Storage, auth: Auth, config: Config): Router {
  debug('initialized readme web api');
  const pkgRouter = Router(); /* eslint new-cap: 0 */

  pkgRouter.get(
    [WebUrls.readme_package_scoped_version, WebUrls.readme_package_version],
    scopedPackageAccess(auth, config),
    async function (
      req: $RequestExtend,
      res: $ResponseExtend,
      next: $NextFunctionVer
    ): Promise<void> {
      debug('readme hit');
      const name = (req as $RequestExtend & { scopedPackageName: string }).scopedPackageName;
      debug('readme name %o', name);
      const requestOptions = getRequestOptions(req);
      try {
        const manifest = (await storage.getPackageByOptions({
          name,
          uplinksLook: true,
          abbreviated: false,
          requestOptions,
        })) as Manifest;
        debug('readme pkg %o', manifest?.name);
        // TODO: sanitize query
        const { v } = req.query;
        // `v` may be a version or a dist-tag; anything else is a 404
        let requestedVersion: string | undefined;
        if (typeof v === 'string') {
          requestedVersion = resolveVersion(manifest, v);
          if (!requestedVersion) {
            debug('version %o not found for %o', v, name);
            res.status(HTTP_STATUS.NOT_FOUND);
            res.end();
            return;
          }
        }
        res.set(HEADER_TYPE.CONTENT_TYPE, HEADERS.TEXT_PLAIN_UTF8);
        next(await getPackageReadme(storage, config, manifest, requestedVersion));
      } catch (err) {
        next(err);
      }
    }
  );
  return pkgRouter;
}

export default addReadmeWebApi;
