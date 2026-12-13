import styled from '@emotion/styled';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import satisfies from 'semver/functions/satisfies.js';

import type { Theme } from '../../Theme';
import type { PackageMetaInterface } from '../../types/packageMeta';
import { useConfig } from '../../providers';
import { debounce } from '../../utils/debounce';
import VersionsHistoryList from './HistoryList';
import VersionsTagList from './TagList';

export type Props = { packageMeta?: PackageMetaInterface; packageName: string };

export const StyledText = styled(Typography)<{ theme?: Theme }>((props) => ({
  fontWeight: props.theme && props.theme.fontWeight.bold,
  textTransform: 'capitalize',
}));

const Versions: React.FC<Props> = ({ packageMeta, packageName }) => {
  const { t } = useTranslation();
  const { configOptions } = useConfig();
  const { versions = {}, time = {}, ['dist-tags']: distTags = {} } = packageMeta ?? {};

  const [textSearch, setTextSearch] = useState('');
  // one debounced handler for the component's life, so keystrokes share a single timer
  const handleSearchChange = useMemo(
    () =>
      debounce((e: React.ChangeEvent<HTMLInputElement>) => {
        setTextSearch(e.target.value);
      }, 200),
    []
  );
  useEffect(() => handleSearchChange.cancel, [handleSearchChange]);
  // the detail routes reuse this mounted component across packages: drop the filter,
  // typed or still pending, so the previous package's text does not apply to the next one
  useEffect(() => {
    handleSearchChange.cancel();
    setTextSearch('');
  }, [packageName, handleSearchChange]);
  const packageVersions = useMemo(() => {
    if (textSearch === '') {
      return versions;
    }
    return Object.keys(versions).reduce((acc, version) => {
      if (typeof versions[version] !== 'undefined') {
        if (satisfies(version, textSearch, { includePrerelease: true, loose: true })) {
          acc[version] = versions[version];
        }
      }
      return acc;
    }, {});
  }, [versions, textSearch]);

  if (!packageMeta || Object.keys(packageMeta).length === 0) {
    return null;
  }
  const hideDeprecatedVersions = configOptions.hideDeprecatedVersions;
  const hasDistTags = distTags && Object.keys(distTags).length > 0 && packageName;
  const hasVersionHistory =
    packageVersions && Object.keys(packageVersions).length > 0 && packageName;

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box data-testid="versions" sx={{ m: { xs: 0, sm: 2 } }}>
          {hasDistTags ? (
            <>
              <StyledText variant="subtitle1">
                {t('versions.current-tags')}
                <span>{` (${Object.keys(distTags).length})`}</span>
              </StyledText>
              <VersionsTagList packageName={packageName} tags={distTags} time={time} />
            </>
          ) : null}
          <>
            <StyledText variant="subtitle1">
              {t('versions.version-history')}
              <span>{` (${Object.keys(packageVersions).length})`}</span>
            </StyledText>
            <TextField
              // uncontrolled input: remount on navigation to clear its text
              key={packageName}
              helperText={t('versions.search.placeholder')}
              onChange={handleSearchChange}
              size="small"
              variant="standard"
              sx={{ width: { xs: '100%', sm: '50%' } }}
            />
          </>
          {hasVersionHistory ? (
            <>
              {hideDeprecatedVersions === true && (
                <Alert severity="info" sx={{ marginTop: 1, marginBottom: 1 }}>
                  {t('versions.hide-deprecated')}
                </Alert>
              )}
              <VersionsHistoryList
                packageName={packageName}
                time={time}
                versions={packageVersions}
              />
            </>
          ) : null}
        </Box>
      </CardContent>
    </Card>
  );
};

export default Versions;
