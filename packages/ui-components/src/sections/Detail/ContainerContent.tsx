import React from 'react';

import { useVersion } from '../../providers';
import loadable from '../../utils/loadable';
import ReadmeSection from './ReadmeSection';

export enum TabPosition {
  README = 'readme',
  DEPENDENCIES = 'dependencies',
  VERSIONS = 'versions',
  UPLINKS = 'uplinks',
}

const Versions = loadable(() => import('../../components/Versions'));
const UpLinks = loadable(() => import('../../components/UpLinks'));

const Dependencies = loadable(() => import('../../components/Dependencies'));

interface Props {
  tabPosition: TabPosition;
  readDescription?: string;
}

const ContainerContent: React.FC<Props> = ({ tabPosition, readDescription }) => {
  const { isReadmeLoading, packageMeta, packageName } = useVersion();
  switch (tabPosition) {
    case TabPosition.README:
      return <ReadmeSection description={readDescription} isLoading={isReadmeLoading} />;
    case TabPosition.UPLINKS:
      return <UpLinks packageMeta={packageMeta} />;
    case TabPosition.VERSIONS:
      return <Versions packageMeta={packageMeta} packageName={packageName} />;
    case TabPosition.DEPENDENCIES:
      return <Dependencies packageMeta={packageMeta} />;
    default:
      return null;
  }
};

export default ContainerContent;
