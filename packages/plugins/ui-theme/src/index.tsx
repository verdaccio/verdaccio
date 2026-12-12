import React from 'react';
import { createRoot } from 'react-dom/client';

import type { WebPageData } from '@verdaccio/types';
import {
  AppConfigurationProvider,
  AuthProvider,
  ErrorBoundary,
  PersistenceSettingProvider,
  StyleBaseline,
  ThemeProvider,
} from '@verdaccio/ui-components';

import App from './App';

const container = document.getElementById('root');

if (!container) {
  throw new Error('Root container missing');
}

const AppContainer = ({ initialData }: { initialData?: WebPageData }) => (
  <ErrorBoundary>
    <AppConfigurationProvider>
      <ThemeProvider>
        <StyleBaseline />
        <PersistenceSettingProvider>
          <AuthProvider>
            <App initialData={initialData} />
          </AuthProvider>
        </PersistenceSettingProvider>
      </ThemeProvider>
    </AppConfigurationProvider>
  </ErrorBoundary>
);

const state = document.getElementById('verdaccio-state');
const mount = () => createRoot(container).render(<AppContainer />);
if (state?.textContent && container.hasChildNodes()) {
  import('./hydrate').then(({ hydrate }) => hydrate(container, state, AppContainer)).catch(mount);
} else {
  mount();
}
