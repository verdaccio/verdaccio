import React from 'react';
import { Outlet, Route as RouterRoute, Routes } from 'react-router';
import { SWRConfig } from 'swr';

import { changePasswordRoute } from '../../features/change-password';
import { createUserRoute } from '../../features/create-user';
import { stageRoutes } from '../../features/stage';
import { ManifestsProvider, VersionProvider } from '../../providers';
import { useConfig } from '../../providers/AppConfigurationProvider/AppConfigurationProvider';
import { Route } from '../../utils';
import loadable from '../../utils/loadable';
import NotFound from '../NotFound';

const VersionPage = loadable(() => import('../../pages/Version'));
const Front = loadable(() => import('../../pages/Front'));
const Login = loadable(() => import('../../pages/Security/Login'));
const Success = loadable(() => import('../../pages/Security/Success'));

const versionElement = (
  <VersionProvider>
    <VersionPage />
  </VersionProvider>
);

const AppRoute: React.FC = () => {
  const { configOptions } = useConfig();
  const createUserEnabled = configOptions?.flags?.createUser;
  const changePasswordEnabled = configOptions?.flags?.changePassword;
  const stageEnabled = configOptions?.flags?.stage;
  return (
    <SWRConfig value={{ revalidateOnFocus: false, revalidateOnReconnect: false }}>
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
        {stageEnabled && stageRoutes}
        <RouterRoute element={<Outlet />}>
          <RouterRoute element={<Login />} path={Route.LOGIN} />
          <RouterRoute element={<Success />} path={Route.SUCCESS} />
          {createUserEnabled && createUserRoute}
          {changePasswordEnabled && changePasswordRoute}
        </RouterRoute>
        <RouterRoute element={<NotFound />} path="*" />
      </Routes>
    </SWRConfig>
  );
};

export default AppRoute;
