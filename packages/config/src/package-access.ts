import buildDebug from 'debug';
import assert from 'node:assert';

import { errorUtils, objectUtils, validationUtils } from '@verdaccio/core';
import type { PackageAccess } from '@verdaccio/types';

const debug = buildDebug('verdaccio:config:utils');

export interface LegacyPackageList {
  [key: string]: PackageAccess;
}

// @deprecated use @verdaccio/core:authUtils
export const ROLES = {
  $ALL: '$all',
  ALL: 'all',
  $AUTH: '$authenticated',
  $ANONYMOUS: '$anonymous',
  DEPRECATED_ALL: '@all',
  DEPRECATED_AUTH: '@authenticated',
  DEPRECATED_ANONYMOUS: '@anonymous',
};

// @deprecated use @verdaccio/core:authUtils
export const PACKAGE_ACCESS = {
  SCOPE: '@*/*',
  ALL: '**',
};

export function normalizeUserList(groupsList: any): any {
  if (typeof groupsList === 'string') {
    return groupsList.length ? groupsList.split(/\s+/) : [];
  }
  if (Array.isArray(groupsList)) {
    return [...groupsList];
  }
  if (objectUtils.isEmptyObject(groupsList)) {
    return [];
  }
  throw errorUtils.getInternalError(
    'CONFIG: bad package acl (array or string expected): ' + JSON.stringify(groupsList)
  );
}

export function normalisePackageAccess(packages: LegacyPackageList): LegacyPackageList {
  const normalizedPkgs: LegacyPackageList = { ...packages };
  if (normalizedPkgs['**'] == null) {
    normalizedPkgs['**'] = {
      access: [],
      publish: [],
      unpublish: [],
      stage: [],
      proxy: [],
    };
  }

  for (const pkg in packages) {
    if (Object.prototype.hasOwnProperty.call(packages, pkg)) {
      const packageAccess = packages[pkg];
      debug('package access %s for %s ', packageAccess, pkg);
      assert(
        validationUtils.isObject(packageAccess),
        `CONFIG: bad "'${pkg}'" package description (object expected)`
      );

      normalizedPkgs[pkg].access = normalizeUserList(packageAccess.access);
      normalizedPkgs[pkg].publish = normalizeUserList(packageAccess.publish);
      normalizedPkgs[pkg].proxy = normalizeUserList(packageAccess.proxy);
      // if unpublish is not defined, we set to false to fallback in publish access
      normalizedPkgs[pkg].unpublish =
        packageAccess.unpublish === undefined ? false : normalizeUserList(packageAccess.unpublish);
      // same fallback for stage: undefined means "whoever may publish may stage"
      normalizedPkgs[pkg].stage =
        packageAccess.stage === undefined ? false : normalizeUserList(packageAccess.stage);
    }
  }

  return normalizedPkgs;
}
