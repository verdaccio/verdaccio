import assert from 'node:assert';

import { authUtils, objectUtils } from '@verdaccio/core';
import type { PackageList, UpLinksConfList } from '@verdaccio/types';

export const DEFAULT_REGISTRY = 'https://registry.npmjs.org';
export const DEFAULT_UPLINK = 'npmjs';

const BLACKLIST = {
  all: true,
  anonymous: true,
  undefined: true,
  owner: true,
  none: true,
};

export function uplinkSanityCheck(
  uplinks: UpLinksConfList,
  users: any = BLACKLIST
): UpLinksConfList {
  const newUplinks = objectUtils.shallowClone(uplinks);
  let newUsers = objectUtils.shallowClone(users);

  for (const uplink in newUplinks) {
    if (Object.prototype.hasOwnProperty.call(newUplinks, uplink)) {
      if (typeof newUplinks[uplink].cache === 'undefined') {
        newUplinks[uplink].cache = true;
      }
      newUsers = sanityCheckNames(uplink, newUsers);
    }
  }

  return newUplinks;
}

export function sanityCheckUplinksProps(configUpLinks: UpLinksConfList): UpLinksConfList {
  const uplinks = objectUtils.shallowClone(configUpLinks);

  for (const uplink in uplinks) {
    if (Object.prototype.hasOwnProperty.call(uplinks, uplink)) {
      assert(uplinks[uplink].url, 'CONFIG: no url for uplink: ' + uplink);
      assert(
        typeof uplinks[uplink].url === 'string',
        'CONFIG: wrong url format for uplink: ' + uplink
      );
      uplinks[uplink].url = uplinks[uplink].url.replace(/\/$/, '');
    }
  }

  return uplinks;
}

export function getProxiesForPackage(pkg: string, packages: PackageList): string[] {
  const matchedPkg = authUtils.getMatchedPackagesSpec(pkg, packages);
  return matchedPkg?.proxy || [];
}

export function hasProxyTo(pkg: string, upLink: string, packages: PackageList): boolean {
  const proxyList = getProxiesForPackage(pkg, packages);
  if (proxyList) {
    return proxyList.some((curr) => upLink === curr);
  }

  return false;
}

export function sanityCheckNames(item: string, users: any): any {
  assert(
    item !== 'all' &&
      item !== 'owner' &&
      item !== 'anonymous' &&
      item !== 'undefined' &&
      item !== 'none',
    'CONFIG: reserved uplink name: ' + item
  );
  assert(!item.match(/\s/), 'CONFIG: invalid uplink name: ' + item);
  assert(users[item] == null, 'CONFIG: duplicate uplink name: ' + item);
  users[item] = true;

  return users;
}
