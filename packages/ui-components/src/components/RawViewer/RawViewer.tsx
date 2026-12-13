import CloseIcon from '@mui/icons-material/Close';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { PackageMetaInterface } from '../../types/packageMeta';
import JsonTree from './JsonTree';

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

type Props = {
  isOpen: boolean;
  onClose: () => void;
  packageMeta: PackageMetaInterface;
};

const RawViewer: React.FC<Props> = ({ isOpen = false, onClose, packageMeta }) => {
  const { t } = useTranslation();
  return (
    <Dialog data-testid={'rawViewer--dialog'} fullScreen={true} open={isOpen}>
      <ViewerTitle id="viewer-title" onClose={onClose}>
        {t('action-bar-action.raw-title', { package: packageMeta.latest.name })}
      </ViewerTitle>
      <DialogContent>
        <JsonTree value={packageMeta} />
      </DialogContent>
    </Dialog>
  );
};

export default RawViewer;
