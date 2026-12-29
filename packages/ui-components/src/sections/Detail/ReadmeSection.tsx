import Box from '@mui/material/Box';
import React from 'react';
import { useTranslation } from 'react-i18next';

import { ReadmeSkeleton } from '../../components/Loading';
import Readme from '../../components/Readme';

interface Props {
  description?: string;
  isLoading?: boolean;
}

const DetailContainerContentReadme: React.FC<Props> = ({ description, isLoading = false }) => {
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <Box aria-busy={true} aria-label={t('loading')} role="status">
        <ReadmeSkeleton />
      </Box>
    );
  }

  if (!description) {
    return null;
  }

  return <Readme description={description} />;
};

export default DetailContainerContentReadme;
