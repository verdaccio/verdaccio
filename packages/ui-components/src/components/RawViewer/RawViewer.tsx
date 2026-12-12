import type { CollapsedFieldProps } from '@microlink/react-json-view';
import ReactJsonView from '@microlink/react-json-view';
import CloseIcon from '@mui/icons-material/Close';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { Theme } from '../../Theme';
import type { PackageMetaInterface } from '../../types/packageMeta';

export interface ViewerTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const ViewerTitle = (props: ViewerTitleProps) => {
  const { children, onClose } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          data-testid="close-raw-viewer"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export const MAX_EXPANDED_ENTRIES = 100;

// the viewer is not virtualized: a manifest with thousands of versions must open folded
export function shouldCollapseField({ src, namespace }: CollapsedFieldProps): boolean {
  return namespace.length > 1 && Object.keys(src).length > MAX_EXPANDED_ENTRIES;
}

type Props = {
  isOpen: boolean;
  onClose: () => void;
  packageMeta: PackageMetaInterface;
};

const RawViewer: React.FC<Props> = ({ isOpen = false, onClose, packageMeta }) => {
  const { t } = useTranslation();
  const theme: Theme = useTheme();
  return (
    <Dialog data-testid={'rawViewer--dialog'} fullScreen={true} open={isOpen}>
      <ViewerTitle id="viewer-title" onClose={onClose}>
        {t('action-bar-action.raw-title', { package: packageMeta.latest.name })}
      </ViewerTitle>
      <DialogContent>
        <ReactJsonView
          collapseStringsAfterLength={200}
          collapsed={2}
          enableClipboard={true}
          groupArraysAfterLength={10}
          shouldCollapse={shouldCollapseField}
          src={packageMeta}
          theme={theme.palette.mode == 'light' ? 'bright:inverted' : 'bright'}
        />
      </DialogContent>
    </Dialog>
  );
};

export default RawViewer;
