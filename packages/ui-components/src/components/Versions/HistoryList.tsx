import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import React, { useCallback, useMemo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { useScrollMargin } from '../../hooks/useScrollMargin';
import { useConfig } from '../../providers';
import type { Time, Versions } from '../../types/packageMeta';
import { Route, utils } from '../../utils';
import Link from '../Link';
import { ListItemText, Spacer } from './styles';

interface Props {
  versions: Versions;
  packageName: string;
  time: Time;
}

export function filterDeprecated(versions: Versions) {
  const versionsIds = Object.keys(versions);
  return versionsIds.reduce((prev, current) => {
    if (!versions[current].deprecated) {
      prev[current] = versions[current];
    }

    return prev;
  }, {});
}

const ESTIMATED_ROW_HEIGHT = 37;

const VersionsHistoryList: React.FC<Props> = ({ versions, packageName, time }) => {
  const { t } = useTranslation();
  const { configOptions } = useConfig();
  const hideDeprecatedVersions = configOptions.hideDeprecatedVersions;
  const listRef = useRef<HTMLUListElement>(null);
  const scrollMargin = useScrollMargin(listRef);

  const sortedVersions = useMemo(() => {
    const listVersions = hideDeprecatedVersions ? filterDeprecated(versions) : versions;
    const publishedAt = (version: string) =>
      time[version] ? new Date(time[version]).getTime() : 0;
    return Object.keys(listVersions)
      .map((version) => ({ version, publishedAt: publishedAt(version) }))
      .sort((a, b) => b.publishedAt - a.publishedAt)
      .map(({ version }) => version);
  }, [versions, time, hideDeprecatedVersions]);

  // a stable key callback: a new identity makes the virtualizer rebuild every row offset
  const getItemKey = useCallback((index: number) => sortedVersions[index], [sortedVersions]);

  // the virtualizer is not memoizable; nothing here is compiled with React Compiler
  // oxlint-disable-next-line react/incompatible-library
  const virtualizer = useWindowVirtualizer({
    count: sortedVersions.length,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    getItemKey,
    overscan: 10,
    scrollMargin,
  });

  return (
    <List
      dense={true}
      ref={listRef}
      sx={{ height: virtualizer.getTotalSize(), position: 'relative' }}
    >
      {virtualizer.getVirtualItems().map((row) => {
        const version = sortedVersions[row.index];
        const isDeprecated = typeof versions[version]?.deprecated === 'string';
        return (
          <ListItem
            className="version-item"
            data-index={row.index}
            data-testid={`version-${version}`}
            key={row.key}
            ref={virtualizer.measureElement}
            style={{ transform: `translateY(${row.start - scrollMargin}px)` }}
            sx={{ pr: 0, position: 'absolute', top: 0, left: 0, width: '100%' }}
          >
            <Link to={`${Route.DETAIL}${packageName}/v/${version}`} variant="outline">
              <ListItemText
                data-testid={`version-list-link`}
                disableTypography={false}
                primary={version}
                sx={isDeprecated ? { textDecoration: 'line-through' } : undefined}
              />
            </Link>
            {isDeprecated ? (
              <Chip
                color="warning"
                data-testid="deprecated-badge"
                label={t('versions.deprecated')}
                size="small"
                sx={{ marginLeft: 1 }}
                variant="outlined"
              />
            ) : null}
            <Spacer />
            <ListItemText
              data-testid={`version-list-text`}
              primary={
                time[version]
                  ? utils.formatDateDistance(time[version])
                  : t('versions.not-available')
              }
              slotProps={{
                primary: { title: time[version] ? utils.formatDate(time[version]) : undefined },
              }}
            />
          </ListItem>
        );
      })}
    </List>
  );
};

export default VersionsHistoryList;
