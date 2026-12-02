import type { Preview, StoryFn } from '@storybook/react-vite';
import { mswLoader } from 'msw-storybook-addon/csf3';
import { setupWorker } from 'msw/browser';
import type { HttpNetworkFrame } from 'msw/experimental';
import React from 'react';

import {
  AppConfigurationProvider,
  PersistenceSettingProvider,
  StyleBaseline,
  ThemeProvider,
  TranslatorProvider,
} from '../src';
import { AuthProvider } from '../src/providers';
import i18n, { listLanguages } from './i18n';

// preview-head file contains the __VERDACCIO_BASENAME_UI_OPTIONS
// required by AppConfigurationProvider
export const withMuiTheme = (Story: StoryFn) => (
  <TranslatorProvider onMount={() => ({})} i18n={i18n} listLanguages={listLanguages}>
    <PersistenceSettingProvider>
      <AppConfigurationProvider>
        <ThemeProvider>
          <>
            <StyleBaseline />
            <AuthProvider>
              <Story />
            </AuthProvider>
          </>
        </ThemeProvider>
      </AppConfigurationProvider>
    </PersistenceSettingProvider>
  </TranslatorProvider>
);

const loadMsw = mswLoader(async () => {
  const worker = setupWorker();
  await worker.start({
    async onUnhandledFrame({ frame, defaults }) {
      if (frame.protocol !== 'http') return;
      const { request } = (frame as HttpNetworkFrame).data;
      if (new URL(request.url).pathname.includes('/-/verdaccio/')) {
        await defaults.error();
        throw new Error(`Missing Storybook handler for ${request.method} ${request.url}`);
      }
    },
  });
  return worker;
});

/*
 * Setup the preview
 */
const preview: Preview = {
  parameters: {
    actions: { argTypesRegex: '^on[A-Z].*' },
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/,
      },
    },
  },
  decorators: [withMuiTheme],
  loaders: [loadMsw],
};

export default preview;
