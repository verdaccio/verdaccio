import React from 'react';
import { Route as RouterRoute } from 'react-router';

import { Route } from '../../utils';
import loadable from '../../utils/loadable';

const AddUser = loadable(() => import('./AddUser'));

/** An element, not a component: `Routes` only accepts routes as children. */
export const createUserRoute = <RouterRoute element={<AddUser />} path={Route.ADD_USER} />;
