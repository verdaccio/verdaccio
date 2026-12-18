import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { ManifestWeb } from '../../providers/ManifestsProvider/ManifestsProvider';

type PackageOrigin = 'private' | 'cached';

export type ListedPackage = ManifestWeb & { origin?: PackageOrigin };

/** Returns a badge only when the server identified the package origin. */
export function renderOrigin({ origin }: Partial<ListedPackage>) {
  return origin ? <PackageOriginBadge origin={origin} /> : null;
}

/** Labels a published or cached package and explains its origin in a translated tooltip. */
function PackageOriginBadge({ origin }: { origin: PackageOrigin }) {
  const { t } = useTranslation();
  return (
    <Tooltip title={t(`cachedPackages.origin-${origin}-description`)}>
      <Chip
        color={origin === 'private' ? 'primary' : 'default'}
        data-testid={`package-origin-${origin}`}
        label={t(`cachedPackages.origin-${origin}`)}
        size="small"
        sx={{ ml: 1, verticalAlign: 'middle' }}
        variant="outlined"
      />
    </Tooltip>
  );
}
