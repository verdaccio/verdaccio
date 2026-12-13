import { useCallback, useMemo, useState } from 'react';
import useSWRInfinite from 'swr/infinite';

import { getConfiguration } from '../../configuration';
import { useAuth } from '../../providers/AuthProvider';
import API from '../../store/api';
import { APIRoute } from '../../utils/routes';
import { generateSessionId } from '../../utils/session-id';
import type { ListedPackage } from './PackageOrigin';

interface CachedPackagesPage {
  packages: ListedPackage[];
  /** Cursor for the next page, `null` on the last one. */
  next: string | null;
}

export const CACHED_PAGE_SIZE = 50;

export interface CachedPagination {
  loadMore: () => void;
  hasMore: boolean;
  loading: boolean;
  lastPageEmpty: boolean;
  retry?: () => void;
}

/** Appends cached pages for the current session. An empty private list stays pending until the first cached request settles. */
export function useCachedPackages(
  basePath: string,
  emptyRefreshMs: number,
  privatePackages?: ListedPackage[]
) {
  const showCached = getConfiguration().flags?.cachedPackages === true;
  const { userState } = useAuth();
  const [cachedRefreshInterval, setCachedRefreshInterval] = useState(0);

  // A new login can change access for the same username. Keep credentials out of SWR keys.
  const sessionId = useMemo(
    () => (showCached && userState?.token ? generateSessionId() : ''),
    [showCached, userState?.token]
  );
  const cached = useSWRInfinite<CachedPackagesPage>(
    (_pageIndex, previous: CachedPackagesPage | null) => {
      if (!showCached || previous?.next === null) {
        return null;
      }
      const after = previous ? `&after=${encodeURIComponent(previous.next)}` : '';
      return [
        `${basePath}${APIRoute.PACKAGES}/cached?limit=${CACHED_PAGE_SIZE}${after}`,
        userState?.username ?? '',
        sessionId,
      ];
    },
    ([url]: [string]) => API.request<CachedPackagesPage>(url),
    {
      revalidateFirstPage: cachedRefreshInterval > 0,
      shouldRetryOnError: false,
      revalidateOnFocus: false,
      refreshInterval: cachedRefreshInterval,
      /** Polls only a single empty page with no continuation so an idle client never walks the whole index. */
      onSuccess: (pages) =>
        setCachedRefreshInterval(
          pages.length === 1 && pages[0].next === null && pages[0].packages.length === 0
            ? emptyRefreshMs
            : 0
        ),
    }
  );
  const { setSize, isValidating: isLoadingCached, error: cachedError } = cached;
  const cachedPages = cached.data;
  const lastPage = cachedPages?.[cachedPages.length - 1];
  const hasMoreCached = showCached && !!lastPage && lastPage.next !== null;

  /** Requests the next page once the current page succeeds. A failed request requires an explicit retry. */
  const loadMore = useCallback(() => {
    if (hasMoreCached && !isLoadingCached && !cachedError) {
      setSize((cachedPages?.length ?? 0) + 1);
    }
  }, [hasMoreCached, isLoadingCached, cachedError, cachedPages, setSize]);

  const manifests = useMemo(() => {
    const local = privatePackages ?? [];
    if (!cachedPages) {
      return local;
    }
    // a cached package published here since its page loaded is listed once, as private
    const published = new Set(local.map((pkg) => pkg.name));
    return local.concat(
      cachedPages.flatMap((page) => page.packages).filter((pkg) => !published.has(pkg.name))
    );
  }, [privatePackages, cachedPages]);

  const pagination: CachedPagination | undefined = showCached
    ? {
        loadMore,
        hasMore: hasMoreCached,
        loading: isLoadingCached,
        lastPageEmpty: lastPage?.packages.length === 0,
        /** Retries the requested page count while preserving rows already on screen. */
        retry: cachedError ? () => void setSize(cached.size) : undefined,
      }
    : undefined;
  const pending =
    showCached && privatePackages?.length === 0 && !cachedError && cachedPages === undefined;
  return { manifests, pagination, pending };
}
