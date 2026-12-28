import React from 'react';
import { Route as RouterRoute } from 'react-router';

import { Route } from '../../utils';
import loadable from '../../utils/loadable';

const ChangePassword = loadable(() => import('./ChangePassword'));

/** An element, not a component: `Routes` only accepts routes as children. */
export const changePasswordRoute = (
  <RouterRoute element={<ChangePassword />} path={Route.CHANGE_PASSWORD} />
);
