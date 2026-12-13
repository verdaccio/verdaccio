import Divider from '@mui/material/Divider';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import React, { useCallback, useEffect, useRef } from 'react';

import { DownloadProvider, Help, Package, useConfig } from '../..';
import { useScrollMargin } from '../../hooks/useScrollMargin';
import type { ManifestWeb } from '../../providers/ManifestsProvider/ManifestsProvider';
import { utils } from '../../utils';

interface Props {
  packages: ManifestWeb[];
  onEndReached?: () => void;
  renderBadge?: (pkg: ManifestWeb) => React.ReactNode;
}

const ESTIMATED_ROW_HEIGHT = 100;

/** Renders virtual rows with optional badges and signals when the rendered range includes the last package. */
const PackageList: React.FC<Props> = ({ packages, onEndReached, renderBadge }) => {
  const { configOptions } = useConfig();
  const listRef = useRef<HTMLDivElement>(null);
  // the window scrolls, not the list
  const scrollMargin = useScrollMargin(listRef);
  const count = packages?.length ?? 0;

  // a stable key callback: a new identity makes the virtualizer rebuild every row offset
  const getItemKey = useCallback((index: number) => packages[index].name, [packages]);

  // the virtualizer is not memoizable; nothing here is compiled with React Compiler
  // oxlint-disable-next-line react/incompatible-library
  const virtualizer = useWindowVirtualizer({
    count,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    getItemKey,
    overscan: 3,
    scrollMargin,
  });

  const rows = virtualizer.getVirtualItems();
  const atEnd = rows.at(-1)?.index === count - 1;
  useEffect(() => {
    if (atEnd) {
      onEndReached?.();
    }
  }, [atEnd, onEndReached]);

  if (count === 0) {
    return <Help />;
  }

  return (
    <DownloadProvider>
      <div ref={listRef} style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {rows.map((row) => {
          const { name, version, description, time, keywords, dist, homepage, bugs, author } =
            packages[row.index];
          // TODO: move format license to API side.
          const formattedLicense = utils.formatLicense(packages[row.index].license);
          return (
            <div
              data-index={row.index}
              key={row.key}
              ref={virtualizer.measureElement}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${row.start - scrollMargin}px)`,
              }}
            >
              {row.index !== 0 && <Divider />}
              <Package
                author={author}
                badge={renderBadge?.(packages[row.index])}
                bugs={bugs}
                description={description}
                dist={dist}
                homepage={homepage}
                keywords={keywords}
                license={formattedLicense}
                name={name}
                showDownload={configOptions.showDownloadTarball}
                time={time}
                version={version}
              />
            </div>
          );
        })}
      </div>
    </DownloadProvider>
  );
};

export default PackageList;
