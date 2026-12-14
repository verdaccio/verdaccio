import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import React from 'react';
import { useTranslation } from 'react-i18next';

import type { PackageMetaInterface } from '../../types/packageMeta';
import { utils } from '../../utils';
import NoItems from '../NoItems';
import UpLinkLink from './UplinkLink';
import { ListItemText, Spacer, StyledText } from './styles';

const UpLinks: React.FC<{ packageMeta?: PackageMetaInterface }> = ({ packageMeta }) => {
  const { t } = useTranslation();

  if (!packageMeta?._uplinks || !packageMeta.latest) {
    return null;
  }

  const { _uplinks: uplinks, latest } = packageMeta;

  if (Object.keys(uplinks).length === 0) {
    return (
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <NoItems data-testid="no-uplinks" text={t('uplinks.no-items', { name: latest.name })} />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box data-testid="uplinks" sx={{ m: 2 }}>
          <StyledText variant="subtitle1">{t('uplinks.title')}</StyledText>
          <List dense={true}>
            {Object.keys(uplinks)
              .reverse()
              .map((name) => (
                <ListItem
                  className="version-item"
                  data-testid={`uplink-${name}`}
                  key={name}
                  sx={{ pr: 0 }}
                >
                  <ListItemText>
                    <UpLinkLink packageName={latest.name} uplinkName={name} />
                  </ListItemText>
                  <Spacer />
                  <ListItemText
                    primary={utils.formatDateDistance(uplinks[name].fetched)}
                    slotProps={{ primary: { title: utils.formatDate(uplinks[name].fetched) } }}
                  />
                </ListItem>
              ))}
          </List>
        </Box>
      </CardContent>
    </Card>
  );
};

export default UpLinks;
