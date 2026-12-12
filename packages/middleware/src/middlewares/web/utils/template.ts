import buildDebug from 'debug';

import type { TemplateUIOptions, ThemeRenderResult } from '@verdaccio/types';

import type { Manifest } from './manifest';
import { getManifestValue } from './manifest';

const debug = buildDebug('verdaccio:web:render:template');

export type Template = {
  manifest: Manifest;
  options: TemplateUIOptions;
  rendered?: ThemeRenderResult;
  metaScripts?: string[];
  scriptsBodyAfter?: string[];
  scriptsBodyBefore?: string[];
};

export interface AssetManifest {
  [key: string]: string;
}

export default function renderTemplate(template: Template, manifest: AssetManifest) {
  const { rendered } = template;
  // JSON lives in an inert script element. Never let package text terminate it.
  const state =
    rendered?.state === undefined
      ? ''
      : `<script id="verdaccio-state" type="application/json">${JSON.stringify(rendered.state).replaceAll('<', '\\u003c')}</script>`;
  debug('manifest %o', manifest);

  return `
    <!DOCTYPE html>
      <html lang="en-us">
      <head>
        <meta charset="utf-8">
        <base href="${template?.options.base}">
        <title>${template?.options?.title ?? ''}</title>
        <link rel="icon" href="${template?.options.base}-/static/favicon.ico">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <script src="${template?.options.base}-/static/ui-options.js"></script>
        ${
          template.manifest.css?.length
            ? getManifestValue(template.manifest.css, manifest, template?.options.base)
                .map((item) => `<link rel="stylesheet" href="${item}">`)
                .join('\n        ')
            : ''
        }
        ${template?.metaScripts ? template.metaScripts.join('') : ''}${rendered?.styles ?? ''}
      </head>
      <body class="body">
        ${template?.scriptsBodyBefore ? template.scriptsBodyBefore.join('') : ''}
        <div id="root">${rendered?.html ?? ''}</div>${state}
        ${getManifestValue(template.manifest.js, manifest, template?.options.base)
          .map((item) => `<script type="module" src="${item}"></script>`)
          .join(`\n        `)}
        ${template?.scriptsBodyAfter ? template.scriptsBodyAfter.join('') : ''}
      </body>
    </html>
  `;
}
