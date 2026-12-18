import Button from '@mui/material/Button';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { CachedPagination } from './useCachedPackages';

/** Offers a manual retry or the next page and disables the button while the request is pending. */
function PageAction({ pagination }: { pagination: CachedPagination }) {
  const { t } = useTranslation();
  return (
    <Button
      data-testid="package-list-load-more"
      disabled={pagination.loading}
      onClick={pagination.retry ?? pagination.loadMore}
      sx={{ mt: 2 }}
      variant="outlined"
    >
      {t(pagination.retry ? 'cachedPackages.retry-cached' : 'cachedPackages.load-more')}
    </Button>
  );
}

/** Uses manual paging after empty pages, while filtering, or after a failure. Otherwise scrolling can load the next page. */
export function getPageControls(pagination: CachedPagination | undefined, filtering: boolean) {
  // An empty or filtered page can leave the last row in view indefinitely.
  const manual =
    pagination?.retry || (pagination?.hasMore && (filtering || pagination.lastPageEmpty));
  return {
    onEndReached: !manual && pagination?.hasMore ? pagination.loadMore : undefined,
    action: manual && pagination ? <PageAction pagination={pagination} /> : null,
  };
}
