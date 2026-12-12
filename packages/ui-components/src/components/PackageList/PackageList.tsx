import Divider from '@mui/material/Divider';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import React, { useLayoutEffect, useRef, useState } from 'react';

import { DownloadProvider, Help, Package, useConfig } from '../..';
import type { ManifestWeb } from '../../providers/ManifestsProvider/ManifestsProvider';
import { utils } from '../../utils';

interface Props {
  packages: ManifestWeb[];
}

const ESTIMATED_ROW_HEIGHT = 100;

const PackageList: React.FC<Props> = ({ packages }) => {
  const { configOptions } = useConfig();
  const listRef = useRef<HTMLDivElement>(null);
  // distance from the top of the page: the window scrolls, not the list
  const [scrollMargin, setScrollMargin] = useState(0);
  const count = packages?.length ?? 0;

  useLayoutEffect(() => {
    if (listRef.current) {
      setScrollMargin(listRef.current.getBoundingClientRect().top + window.scrollY);
    }
  }, []);

  // the virtualizer is not memoizable; nothing here is compiled with React Compiler
  // oxlint-disable-next-line react/incompatible-library
  const virtualizer = useWindowVirtualizer({
    count,
    estimateSize: () => ESTIMATED_ROW_HEIGHT,
    getItemKey: (index) => packages[index].name,
    overscan: 3,
    scrollMargin,
  });

  if (count === 0) {
    return <Help />;
  }

  return (
    <DownloadProvider>
      <div ref={listRef} style={{ height: virtualizer.getTotalSize(), position: 'relative' }}>
        {virtualizer.getVirtualItems().map((row) => {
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
