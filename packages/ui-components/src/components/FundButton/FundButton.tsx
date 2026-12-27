import styled from '@emotion/styled';
import Favorite from '@mui/icons-material/Favorite';
import Button from '@mui/material/Button';
import React from 'react';
import { Trans } from 'react-i18next';

import type { Theme } from '../../Theme';
import type { PackageMetaInterface } from '../../types/packageMeta';
import { url, utils } from '../../utils';
import LinkExternal from '../LinkExternal';

const StyledLink = styled(LinkExternal)<{ theme?: Theme }>(({ theme }) => ({
  marginTop: theme.spacing(2),
  marginBottom: theme.spacing(2),
  textDecoration: 'none',
  display: 'block',
}));

const StyledFavoriteIcon = styled(Favorite)<{ theme?: Theme }>(({ theme }) => ({
  color: theme.palette.love,
}));

const StyledFundStrong = styled('strong')({
  marginRight: 3,
});

// only the translated text goes through; the translation does not decide how it is rendered
const FundLabel: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <StyledFundStrong>{children}</StyledFundStrong>
);

const FundButton: React.FC<{ packageMeta?: PackageMetaInterface }> = ({ packageMeta }) => {
  // funding can be a string, an object or an array of both
  const fundingUrl = utils.getFundingUrl(packageMeta?.latest?.funding);

  if (!fundingUrl || !url.isURL(fundingUrl)) {
    return null;
  }

  return (
    <StyledLink to={fundingUrl} variant="button">
      <Button
        color="primary"
        fullWidth={true}
        startIcon={<StyledFavoriteIcon />}
        variant="outlined"
      >
        <Trans components={[<FundLabel key="fund" />]} i18nKey="button.fund-this-package" />
      </Button>
    </StyledLink>
  );
};

export default FundButton;
