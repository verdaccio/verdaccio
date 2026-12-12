import React, { useMemo, useState } from 'react';
import { Outlet, Route as RouterRoute, Routes, useLocation } from 'react-router';
import { SWRConfig } from 'swr';

import type { WebPageData } from '@verdaccio/types';

import { buildUrl } from '../../api/use-data';
import { ManifestsProvider, VersionProvider, useAuth } from '../../providers';
import { useConfig } from '../../providers/AppConfigurationProvider/AppConfigurationProvider';
import { stripTrailingSlash } from '../../store/utils';
import loadable from '../../utils/loadable';
import { APIRoute, Route } from '../../utils/routes';
import NotFound from '../NotFound';

const loadVersion = () => import('../../pages/Version');
const loadFront = () => import('../../pages/Front');
const VersionPage = loadable(loadVersion);
const Front = loadable(loadFront);

export function preloadPage(kind: WebPageData['kind']) {
  return kind === 'home' ? loadFront() : loadVersion();
}

const Login = loadable(() => import('../../pages/Security/Login'));
const Success = loadable(() => import('../../pages/Security/Success'));
const AddUser = loadable(() => import('../../pages/Security/AddUser'));
const ChangePassword = loadable(() => import('../../pages/Security/ChangePassword'));
const StageList = loadable(() => import('../../pages/Stage/StageList'));
const StageDetail = loadable(() => import('../../pages/Stage/StageDetail'));

const versionElement = (
  <VersionProvider>
    <VersionPage />
  </VersionProvider>
);

function initialResponses(base: string, data?: WebPageData) {
  if (!data) return {};
  const path = stripTrailingSlash(base);
  if (data.kind === 'home') {
    return { [buildUrl(path, APIRoute.PACKAGES)]: data.packages };
  }
  return {
    [buildUrl(path, APIRoute.SIDEBAR, data.name, data.version)]: data.sidebar,
    [buildUrl(path, APIRoute.README, data.name, data.version)]: data.readme,
  };
}

const AppRoute: React.FC<{ initialData?: WebPageData }> = ({ initialData }) => {
  const { configOptions } = useConfig();
  const { userState } = useAuth();
  const { pathname } = useLocation();
  const [firstPath] = useState(pathname);
  const [initial, setInitial] = useState(initialData);
  // Search and scope filters change the query but still need the same package list.
  if (initial && (userState?.token || pathname !== firstPath)) setInitial(undefined);
  const refresh = initial?.kind === 'home' && (initial.partial || !initial.packages.length);
  const fallback = useMemo(
    () => initialResponses(configOptions.base, initial),
    [configOptions.base, initial]
  );
  const createUserEnabled = configOptions?.flags?.createUser;
  const changePasswordEnabled = configOptions?.flags?.changePassword;
  const stageEnabled = configOptions?.flags?.stage;
  return (
    <SWRConfig
      value={{
        ...(initial && { fallback, revalidateIfStale: refresh }),
        revalidateOnFocus: false,
        revalidateOnReconnect: false,
      }}
    >
      <Routes>
        <RouterRoute
          element={
            <ManifestsProvider>
              <Front />
            </ManifestsProvider>
          }
          path={Route.ROOT}
        />
        <RouterRoute element={versionElement} path={Route.SCOPE_PACKAGE_VERSION} />
        <RouterRoute element={versionElement} path={Route.SCOPE_PACKAGE} />
        <RouterRoute element={versionElement} path={Route.PACKAGE_VERSION} />
        <RouterRoute element={versionElement} path={Route.PACKAGE} />
        {stageEnabled && (
          <RouterRoute element={<Outlet />}>
            <RouterRoute element={<StageList />} path={Route.STAGE} />
            <RouterRoute element={<StageDetail />} path={Route.STAGE_DETAIL} />
          </RouterRoute>
        )}
        <RouterRoute element={<Outlet />}>
          <RouterRoute element={<Login />} path={Route.LOGIN} />
          <RouterRoute element={<Success />} path={Route.SUCCESS} />
          {createUserEnabled && <RouterRoute element={<AddUser />} path={Route.ADD_USER} />}
          {changePasswordEnabled && (
            <RouterRoute element={<ChangePassword />} path={Route.CHANGE_PASSWORD} />
          )}
        </RouterRoute>
        <RouterRoute element={<NotFound />} path="*" />
      </Routes>
    </SWRConfig>
  );
};

export default AppRoute;
