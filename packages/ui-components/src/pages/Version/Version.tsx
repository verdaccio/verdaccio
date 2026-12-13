import React from 'react';

import Forbidden from '../../components/Forbidden';
import GenericError from '../../components/GenericError';
import { VersionSkeleton } from '../../components/Loading';
import NotFound from '../../components/NotFound';
import { VersionLayout } from '../../layouts/Version';
import { useVersion } from '../../providers/VersionProvider';

const Version: React.FC = () => {
  const { hasNotBeenFound, isForbidden, isUnAuthorized, isError, isLoading, packageMeta } =
    useVersion();

  if (isLoading) {
    return <VersionSkeleton />;
  }

  if (isUnAuthorized) {
    return <Forbidden />;
  }

  if (isForbidden) {
    return <Forbidden />;
  }

  if (hasNotBeenFound) {
    return <NotFound />;
  }

  // 5xx, network failures or a manifest that never arrived: rendering the
  // layout without packageMeta crashes the tab components
  if (isError || !packageMeta) {
    return <GenericError />;
  }

  return <VersionLayout />;
};

export default Version;
