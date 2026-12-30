import { DIST_TAGS } from '@verdaccio/core';
import type { Storage } from '@verdaccio/store';
import type { Config, Manifest } from '@verdaccio/types';

import { isVersionValid } from '../../web-utils';

/**
 * Experimental (`flags.tarballMetadata`): when the manifest has no README for the version,
 * read it from that version's tarball before falling back to the latest or root README.
 */
export async function getTarballReadme(
  storage: Storage,
  config: Config,
  manifest: Manifest,
  requestedVersion?: string
): Promise<string | undefined> {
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
}
