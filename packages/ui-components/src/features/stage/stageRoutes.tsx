import React from 'react';
import { Outlet, Route as RouterRoute } from 'react-router';

import { Route } from '../../utils';
import loadable from '../../utils/loadable';

const StageList = loadable(() => import('./StageList'));
const StageDetail = loadable(() => import('./StageDetail'));

/** Routes of the staged packages. An element, not a component: `Routes` only accepts routes as children. */
export const stageRoutes = (
  <RouterRoute element={<Outlet />}>
    <RouterRoute element={<StageList />} path={Route.STAGE} />
    <RouterRoute element={<StageDetail />} path={Route.STAGE_DETAIL} />
  </RouterRoute>
);
