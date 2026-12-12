import buildDebug from 'debug';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

import { HEADERS } from '@verdaccio/core';
import type { TemplateUIOptions, ThemeRenderResult } from '@verdaccio/types';
import { isURLhasValidProtocol } from '@verdaccio/url';

import { setSecurityWebHeaders } from './security';
import { sendFileCallback, sendFileSafe } from './utils/file-utils';
import renderHTML from './utils/renderHTML';
import { getUIOptions } from './utils/ui-options';
import { WebUrlsNamespace } from './web-urls';

const debug = buildDebug('verdaccio:middleware:web:render');

type RenderPage = (
  req: express.Request,
  options: TemplateUIOptions,
  signal: AbortSignal
) => Promise<ThemeRenderResult | undefined>;

export function renderWebMiddleware(
  config,
  tokenMiddleware,
  pluginOptions,
  renderPage?: RenderPage
) {
  const { staticPath, manifest, manifestFiles } = pluginOptions;
  debug('static path %o', staticPath);

  /* eslint new-cap:off */
  const router = express.Router();
  if (typeof tokenMiddleware === 'function') {
    router.use(tokenMiddleware);
  }

  router.use(setSecurityWebHeaders);

  // any match within the static is routed to the file system
  router.get(
    WebUrlsNamespace.static,
    function (req: express.Request<{ all: string | string[] }>, res, next) {
      const filename = Array.isArray(req.params.all) ? req.params.all.join('/') : req.params.all;
      if (filename === 'favicon.ico' && config?.web?.favicon) {
        const file = config?.web?.favicon;
        if (isURLhasValidProtocol(file)) {
          debug('redirect to favicon %s', file);
          req.url = file;
          return next();
        }
        debug('render custom favicon %o', file);
        // see sendFileSafe for the reasoning behind `dotfiles: 'allow'`
        res.sendFile(file, { dotfiles: 'allow' }, sendFileCallback(next));
        return;
      }
      debug('render static file %o', filename);
      sendFileSafe(staticPath, filename, res, next);
    }
  );

  function renderLogo(logo: string | undefined): string | undefined {
    // check the origin of the logo
    if (logo && !isURLhasValidProtocol(logo)) {
      // URI related to a local file
      const absoluteLocalFile = path.posix.resolve(logo);
      debug('serve local logo %s', absoluteLocalFile);
      try {
        // TODO: replace existsSync by async alternative
        if (
          fs.existsSync(absoluteLocalFile) &&
          typeof fs.accessSync(absoluteLocalFile, fs.constants.R_OK) === 'undefined'
        ) {
          // Note: `path.join` will break on Windows, because it transforms `/` to `\`
          // Use POSIX version `path.posix.join` instead.
          logo = `/-/static/${path.basename(logo)}`;
          router.get(logo, function (_req, res, next) {
            // @ts-ignore
            debug('serve custom logo  web:%s - local:%s', logo, absoluteLocalFile);
            res.sendFile(
              path.basename(absoluteLocalFile),
              { root: path.dirname(absoluteLocalFile), dotfiles: 'allow' },
              sendFileCallback(next)
            );
          });
          debug('enabled custom logo %s', logo);
        } else {
          logo = undefined;
          debug(`web logo is wrong, path ${absoluteLocalFile} does not exist or is not readable`);
        }
      } catch {
        logo = undefined;
        debug(`web logo is wrong, path ${absoluteLocalFile} does not exist or is not readable`);
      }
    }
    return logo;
  }

  const logo = renderLogo(config?.web?.logo);
  if (config?.web?.logo) {
    config.web.logo = logo;
  }
  const logoDark = renderLogo(config?.web?.logoDark);
  if (config?.web?.logoDark) {
    config.web.logoDark = logoDark;
  }

  // Serve external script that loads UI options
  router.get(WebUrlsNamespace.static + 'ui-options.js', function (req, res) {
    const options = getUIOptions(config, req, res);
    const script = `window.__VERDACCIO_BASENAME_UI_OPTIONS=${JSON.stringify(options)};`;
    res.setHeader(HEADERS.CACHE_CONTROL, HEADERS.NO_CACHE);
    res.setHeader(HEADERS.CONTENT_TYPE, HEADERS.JAVASCRIPT_CHARSET);
    res.send(script);
  });

  router.get([WebUrlsNamespace.web, WebUrlsNamespace.root], async function (req, res) {
    const options = getUIOptions(config, req, res);
    if (renderPage && req.method === 'GET') {
      const controller = new AbortController();
      const abort = () => controller.abort();
      res.once('close', abort);
      const timeout = setTimeout(abort, 3000);
      try {
        const rendered = await Promise.race([
          renderPage(req, options, controller.signal),
          new Promise<undefined>((resolve) => {
            controller.signal.addEventListener('abort', () => resolve(undefined), { once: true });
          }),
        ]);
        if (rendered?.html && !controller.signal.aborted) {
          renderHTML(config, manifest, manifestFiles, options, res, rendered);
          return;
        }
      } catch (error) {
        debug('server rendering failed, using client rendering: %o', error);
      } finally {
        clearTimeout(timeout);
        res.off('close', abort);
      }
    }
    if (!res.destroyed && !res.headersSent) {
      renderHTML(config, manifest, manifestFiles, options, res);
    }
  });

  // any match within the asset folder is routed to the file system
  if (config?.web?.assetFolder) {
    router.get(
      WebUrlsNamespace.assets,
      function (req: express.Request<{ all: string | string[] }>, res, next) {
        const filename = Array.isArray(req.params.all) ? req.params.all.join('/') : req.params.all;
        sendFileSafe(config.web.assetFolder, filename, res, next);
      }
    );
  }

  return router;
}
