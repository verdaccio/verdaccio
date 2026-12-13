import { getConfiguration } from '../../configuration';
import type { ManifestsContextProps } from '../../providers/ManifestsProvider/ManifestsProvider';
import { EMPTY_REGISTRY_REFRESH_MS } from '../../providers/ManifestsProvider/ManifestsProvider';
import { stripTrailingSlash } from '../../store/utils';
import { renderOrigin } from './PackageOrigin';
import { getPageControls } from './PageControls';
import { useCachedPackages } from './useCachedPackages';

const base = stripTrailingSlash(getConfiguration().base ?? '');

export function usePackageListing(local: Partial<ManifestsContextProps>) {
  const { manifests, pagination, pending } = useCachedPackages(
    base,
    EMPTY_REGISTRY_REFRESH_MS,
    local.manifests
  );
  if (!pagination) {
    return local;
  }
  return {
    ...local,
    manifests,
    isLoading: local.isLoading || pending,
    renderBadge: renderOrigin,
    getPageControls: (filtering: boolean) => getPageControls(pagination, filtering),
  };
}
