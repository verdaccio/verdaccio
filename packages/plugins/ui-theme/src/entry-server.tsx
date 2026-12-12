import React from 'react';
import { renderToString } from 'react-dom/server';

import type { ThemeRenderContext, ThemeRenderResult } from '@verdaccio/types';

import { InitialPage } from './InitialPage';

export function render({ data, options, signal }: ThemeRenderContext): ThemeRenderResult {
  signal.throwIfAborted();
  const { basename, title, primaryColor, darkMode, language } = options;
  const state = { options: { basename, title, primaryColor, darkMode, language }, data };
  // Very large manifests are better fetched by the browser.
  if (Buffer.byteLength(JSON.stringify(state)) > 512 * 1024) return { html: '' };
  return { html: renderToString(<InitialPage {...state} />), state };
}
