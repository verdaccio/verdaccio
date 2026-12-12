import React, { useEffect, useState } from 'react';
import { hydrateRoot } from 'react-dom/client';

import type { WebPageData } from '@verdaccio/types';
import { preloadPage } from '@verdaccio/ui-components';

import { InitialPage, type InitialState } from './InitialPage';

export function hydrate(
  container: HTMLElement,
  element: HTMLElement,
  App: React.ComponentType<{ initialData?: WebPageData }>
) {
  const state: InitialState = JSON.parse(element.textContent || '');
  element.remove();
  const page = preloadPage(state.data.kind);
  function HydratedApp() {
    const [ready, setReady] = useState(false);
    useEffect(() => {
      const showApp = () => setReady(true);
      page.then(showApp, showApp);
    }, []);
    return ready ? <App initialData={state.data} /> : <InitialPage {...state} />;
  }
  return hydrateRoot(container, <HydratedApp />);
}
