import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import * as Flags from 'country-flag-icons/react/3x2';
import React, { StrictMode, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import { BrowserRouter, useLocation } from 'react-router';

import {
  ErrorBoundary,
  Footer,
  Header,
  HeaderInfoDialog,
  Loading,
  Markdown,
  Route,
  SearchProvider,
  TranslatorProvider,
  breakPoints,
  useConfig,
} from '@verdaccio/ui-components';

import Contributors from '../components/Contributors';
import Support from '../components/Support';
import about from '../components/about.md';
import license from '../components/license.md';
import i18n from '../i18n/config';
import { listLanguages } from '../i18n/enabledLanguages';
import AppRoute from './AppRoute';

const StyledBox = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.background.default,
}));

const StyledBoxContent = styled(Box)({
  [`@media screen and (min-width: ${breakPoints.container}px)`]: {
    maxWidth: breakPoints.container,
    width: '100%',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
});

const SupportFlag = styled('span')(() => ({
  width: '25px',
}));

function CustomInfoDialog({ onCloseDialog, title, isOpen }) {
  const { t } = useTranslation();
  return (
    <HeaderInfoDialog
      dialogTitle={title}
      isOpen={isOpen}
      onCloseDialog={onCloseDialog}
      tabPanels={[
        {
          element: (
            <>
              <Markdown>{about}</Markdown>
              <Contributors />
            </>
          ),
        },
        { element: <Markdown>{license}</Markdown> },
        { element: <Support /> },
      ]}
      tabs={[
        { label: t('about') },
        { label: t('dialog.license') },
        {
          label: '',
          // icon-only tab: without an aria-label it has no accessible name
          'aria-label': t('dialog.support'),
          icon: (
            <SupportFlag>
              <Flags.UA />
            </SupportFlag>
          ),
        },
      ]}
    />
  );
}

const AppContent: React.FC = () => {
  const { configOptions } = useConfig();
  const location = useLocation();
  const isPlainHeader = [
    Route.LOGIN,
    Route.SUCCESS,
    Route.ADD_USER,
    Route.CHANGE_PASSWORD,
  ].includes(location.pathname as Route);

  return (
    <StyledBox sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <SearchProvider>
        <Header HeaderInfoDialog={CustomInfoDialog} isPlainHeader={isPlainHeader} />
      </SearchProvider>
      <StyledBoxContent sx={{ flexGrow: 1 }}>
        <AppRoute />
      </StyledBoxContent>
      {configOptions.showFooter && <Footer />}
    </StyledBox>
  );
};

// the server computes `basename` from the public url / url_prefix already normalized
// for the router; the raw `url_prefix` config value may lack the leading slash or
// ignore VERDACCIO_PUBLIC_URL, which makes every route (including /) fail to match
// @ts-ignore
const basename = window?.__VERDACCIO_BASENAME_UI_OPTIONS?.basename;

const App: React.FC = () => {
  return (
    <StrictMode>
      <ErrorBoundary>
        <TranslatorProvider i18n={i18n} listLanguages={listLanguages}>
          <Suspense fallback={<Loading />}>
            <BrowserRouter basename={basename}>
              <AppContent />
            </BrowserRouter>
          </Suspense>
        </TranslatorProvider>
      </ErrorBoundary>
    </StrictMode>
  );
};

export default App;
export { AppContent };
