import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import type { PackageMetaInterface } from '../../types/packageMeta';
import { url, utils } from '../../utils';
import loadable from '../../utils/loadable';
import ErrorBoundary from '../ErrorBoundary';
import type { ActionBarActionProps } from './ActionBarAction';
import ActionBarAction from './ActionBarAction';

const RawViewer = loadable(() => import('../RawViewer'));

export type Props = {
  showRaw?: boolean;
  showDownloadTarball?: boolean;
  packageMeta?: PackageMetaInterface;
};

const ActionBar: React.FC<Props> = ({ showRaw, showDownloadTarball = true, packageMeta }) => {
  const { t } = useTranslation();
  const [isRawViewerOpen, setIsRawViewerOpen] = useState(false);
  const closeViewer = () => setIsRawViewerOpen(false);

  if (!packageMeta?.latest) {
    return null;
  }

  const { homepage, bugs, dist } = packageMeta.latest;

  const actions: ActionBarActionProps[] = [];

  if (homepage && url.isURL(homepage)) {
    actions.push({ type: 'VISIT_HOMEPAGE', link: homepage });
  }

  // bugs can be the object form or a plain url string, both valid in npm
  const bugsUrl = utils.getBugsUrl(bugs);
  if (bugsUrl && url.isURL(bugsUrl)) {
    actions.push({ type: 'OPEN_AN_ISSUE', link: bugsUrl });
  }

  if (dist?.tarball && url.isURL(dist.tarball) && showDownloadTarball) {
    actions.push({ type: 'DOWNLOAD_TARBALL', link: dist.tarball });
  }

  if (showRaw) {
    actions.push({ type: 'RAW_DATA', action: () => setIsRawViewerOpen(true) });
  }

  return (
    <Box sx={{ my: 2 }}>
      <Stack direction="row" spacing={1}>
        {actions.map((action) => (
          <ActionBarAction key={action.type} {...action} />
        ))}
      </Stack>
      {isRawViewerOpen && (
        <ErrorBoundary
          fallback={
            <Alert
              closeText={t('button.close')}
              onClose={closeViewer}
              severity="error"
              sx={{ mt: 1 }}
            >
              {t('action-bar-action.raw-error')}
            </Alert>
          }
        >
          <RawViewer isOpen onClose={closeViewer} packageMeta={packageMeta} />
        </ErrorBoundary>
      )}
    </Box>
  );
};

export default ActionBar;
