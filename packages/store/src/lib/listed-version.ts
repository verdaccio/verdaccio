import { DIST_TAGS } from '@verdaccio/core';
import type { GenericBody, Manifest, Version } from '@verdaccio/types';

/** A copy of the `latest` version of a manifest shaped for the web package list, after filters. */
export function listedVersion(filteredManifest: Manifest): Version | null {
  const latest = filteredManifest[DIST_TAGS]?.latest;
  if (!latest || !filteredManifest.versions[latest]) {
    return null;
  }
  const timeList = filteredManifest.time as GenericBody;
  return {
    ...filteredManifest.versions[latest],
    time: timeList?.[latest],
    // for the stars api
    users: filteredManifest.users,
    // readmes may be kept (keep_readmes) but the list never shows them
    readme: '',
  } as Version;
}
