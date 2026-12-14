import styled from '@emotion/styled';
import Box from '@mui/material/Box';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { Theme } from '../../Theme';
import { formatDate, formatDateDistance } from '../../utils/dates';
import Heading from '../Heading';
import { CommonJS, ES6Modules, TypeScript } from '../Icons';

export type ModuleType = 'commonjs' | 'module';

interface Props {
  packageName: string;
  description?: string;
  version: string;
  isLatest: boolean;
  hasTypes?: boolean;
  moduleTypes: ModuleType[];
  time: string;
}

const Icon = styled.div<{ theme?: Theme }>(({ theme }) => ({
  marginLeft: theme.spacing(1),
}));

const ModuleJS: React.FC<{ module: ModuleType | void }> = ({ module }) => {
  if (module === 'commonjs') {
    return (
      <Icon>
        <CommonJS />
      </Icon>
    );
  } else if (module === 'module') {
    return (
      <Icon>
        <ES6Modules />
      </Icon>
    );
  } else {
    return null;
  }
};

const DetailSidebarTitle: React.FC<Props> = ({
  description,
  packageName,
  version,
  isLatest,
  hasTypes,
  moduleTypes,
  time,
}) => {
  const { t } = useTranslation();
  return (
    <Box
      className={'detail-info'}
      sx={{ display: 'flex', flexDirection: 'column', marginBottom: '8px' }}
    >
      <StyledHeading>
        <TitleWrapper>
          <>
            {packageName}
            {hasTypes && (
              <Icon>
                <TypeScript />
              </Icon>
            )}
            {moduleTypes.map((module, index) => (
              <ModuleJS key={index} module={module} />
            ))}
          </>
        </TitleWrapper>
      </StyledHeading>
      {description && <div>{description}</div>}
      <StyledBoxVersion title={time ? formatDate(time) : undefined}>
        {isLatest
          ? t('sidebar.detail.latest-version', { version })
          : t('sidebar.detail.version', { version })}
        {time
          ? ' - ' + t('sidebar.detail.published') + ' ' + formatDateDistance(time)
          : t('versions.not-available')}
      </StyledBoxVersion>
    </Box>
  );
};

export default DetailSidebarTitle;

const TitleWrapper = styled.div({
  display: 'flex',
  alignItems: 'center',
});

const StyledHeading = styled(Heading)({
  fontSize: '1rem',
  fontWeight: 700,
});

const StyledBoxVersion = styled(Box)<{ theme?: Theme }>(({ theme }) => ({
  color: theme.palette.text.secondary,
  fontSize: theme.fontSize.sm,
}));
