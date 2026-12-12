import type { Request } from 'express';

import type { Auth } from '@verdaccio/auth';
import { createAnonymousRemoteUser } from '@verdaccio/config';
import { validationUtils } from '@verdaccio/core';
import type { Storage } from '@verdaccio/store';
import type {
  Config,
  Manifest,
  TemplateUIOptions,
  ThemeRenderer,
  WebPageData,
} from '@verdaccio/types';

import { canAccess, visiblePackages } from './api/package';
import { getPackageReadme } from './api/readme';
import { resolveScopedName } from './api/scoped-access';
import { getSidebar } from './api/sidebar';
import { resolveVersion } from './web-utils';

const HOME_LIMIT = 20;
const DETAIL = /^\/-\/web\/detail\/(?:([^/]+)\/)?([^/]+)(?:\/v\/([^/]+))?\/?$/;

export function createPageRenderer(
  config: Config,
  auth: Auth,
  storage: Storage,
  render: ThemeRenderer
) {
  return async (req: Request, options: TemplateUIOptions, signal: AbortSignal) => {
    if (req.headers.authorization || Object.keys(req.query).length) return;
    const user = createAnonymousRemoteUser();
    // Only public URL information can reach storage or an uplink during SSR.
    const publicUrl = new URL(options.base);
    const requestOptions = {
      host: publicUrl.host,
      protocol: publicUrl.protocol.slice(0, -1),
      headers: { host: publicUrl.host },
    };
    let data: WebPageData;
    if (req.path === '/') {
      const packages = await visiblePackages(
        storage,
        auth,
        config,
        user,
        requestOptions,
        signal,
        HOME_LIMIT + 1
      );
      data = {
        kind: 'home',
        packages: packages.slice(0, HOME_LIMIT),
        partial: packages.length > HOME_LIMIT,
      };
    } else {
      const match = DETAIL.exec(req.path);
      if (!match) return;
      const name = resolveScopedName(
        match[1] && decodeURIComponent(match[1]),
        decodeURIComponent(match[2])
      );
      if (!name || !validationUtils.validatePackage(name) || name.includes('*')) return;
      const version = match[3] && decodeURIComponent(match[3]);
      if (!(await canAccess(auth, name, user))) return;
      signal.throwIfAborted();
      const manifest = (await storage.getPackageByOptions({
        name,
        uplinksLook: true,
        keepUpLinkData: true,
        abbreviated: false,
        requestOptions,
      })) as Manifest;
      signal.throwIfAborted();
      const resolved = version ? resolveVersion(manifest, version) : undefined;
      if (version && !resolved) return;
      const sidebar = getSidebar(manifest, config, requestOptions, resolved);
      if (!sidebar) return;
      const readme = await getPackageReadme(storage, config, manifest, resolved);
      data = { kind: 'detail', name, version, sidebar, readme };
    }
    signal.throwIfAborted();
    return render({ options, data, signal });
  };
}
