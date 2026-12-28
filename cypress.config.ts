import { once } from 'node:events';
import fs from 'node:fs';
import type { Server } from 'node:http';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';

import { defineConfig } from 'cypress';

import { setupVerdaccioTasks } from '@verdaccio/e2e-ui';

const registryUrl = process.env.VERDACCIO_URL || 'http://localhost:4873';

const watchers: Record<string, fs.FSWatcher> = {};

let routingServer: Server | undefined;
let routingStorage: string | undefined;
let routingPrefix = '';

function registryUrls(listener: Server) {
  const publishUrl = `http://127.0.0.1:${(listener.address() as AddressInfo).port}`;
  return { registryUrl: `${publishUrl}${routingPrefix}`, publishUrl };
}

async function stopRoutingRegistry() {
  const listener = routingServer;
  const storage = routingStorage;
  routingServer = undefined;
  routingStorage = undefined;
  try {
    if (listener?.listening) {
      listener.closeAllConnections();
      await new Promise<void>((resolve, reject) => {
        listener.close((error) => (error ? reject(error) : resolve()));
      });
    }
  } finally {
    if (storage) await fs.promises.rm(storage, { recursive: true, force: true });
  }
  return null;
}

/** `urlPrefix: null` starts the registry without `url_prefix`. */
async function startRoutingRegistry(
  projectRoot: string,
  { urlPrefix = '/registry' }: { urlPrefix?: string | null } = {}
) {
  if (routingServer) return registryUrls(routingServer);
  const local = createRequire(path.join(projectRoot, 'package.json'));
  const express = local('express');
  const { startServer } = local('./build/cjs/lib/run-server.cjs');
  routingStorage = await fs.promises.mkdtemp(path.join(os.tmpdir(), 'verdaccio-routing-e2e-'));
  routingPrefix = urlPrefix ?? '';
  try {
    const configPath = path.join(routingStorage, 'config.yaml');
    await fs.promises.writeFile(configPath, '');
    const registry = await startServer({
      storage: path.join(routingStorage, 'data'),
      self_path: configPath,
      configPath,
      ...(urlPrefix ? { url_prefix: urlPrefix } : {}),
      auth: { htpasswd: { file: path.join(routingStorage, 'htpasswd') } },
      uplinks: {},
      packages: { '**': { access: '$all', publish: '$all', unpublish: '$all' } },
      web: { enable: true, title: 'Verdaccio routing' },
      log: { type: 'stdout', format: 'json', level: 'warn' },
    });
    const app = express();
    if (urlPrefix) app.use(urlPrefix, registry);
    // Fixture publishing uses the root; browser requests exercise the prefixed mount.
    app.use('/', registry);
    const listener: Server = app.listen(0, '127.0.0.1');
    routingServer = listener;
    await once(listener, 'listening');
    return registryUrls(listener);
  } catch (error) {
    await stopRoutingRegistry();
    throw error;
  }
}

/**
 * Bundle spec/support files with Vite. TypeScript 7 no longer ships the JS
 * compiler API that Cypress's default webpack/ts-loader preprocessor relies
 * on. Vite is imported dynamically at preprocess time: Cypress bundles this
 * config file (and anything it imports statically) with its own packaged
 * webpack, and a bundled copy of Vite crashes rolldown's native binding.
 */
async function viteBundle(file: Cypress.FileObject): Promise<string> {
  const { filePath, outputPath, shouldWatch } = file;

  if (shouldWatch && !watchers[filePath]) {
    watchers[filePath] = fs.watch(filePath, () => file.emit('rerun'));
    file.on('close', () => {
      watchers[filePath]?.close();
      delete watchers[filePath];
    });
  }

  const { build } = await import('vite');
  const fileName = path.basename(outputPath);
  const globalName = `spec_${fileName.replace(/\W/g, '_')}`;

  await build({
    configFile: false,
    logLevel: 'warn',
    define: {
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'test'),
    },
    resolve: {
      alias: [
        // @verdaccio/e2e-ui mixes browser test suites and Node-only cy.task
        // implementations in one entry point; stub the Node builtins out of
        // the browser spec bundle (they are only invoked inside the tasks,
        // which run in the Cypress server process).
        {
          find: /^(node:)?(fs|fs\/promises|child_process|os|path)$/,
          replacement: path.resolve(__dirname, './cypress/support/node-builtins-stub.cjs'),
        },
      ],
    },
    build: {
      emptyOutDir: false,
      minify: false,
      outDir: path.dirname(outputPath),
      sourcemap: true,
      write: true,
      watch: null,
      lib: {
        entry: filePath,
        fileName: () => fileName,
        formats: ['umd'],
        name: globalName,
      },
    },
  });

  return outputPath;
}

export default defineConfig({
  e2e: {
    baseUrl: registryUrl,
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/e2e.ts',
    setupNodeEvents(on, config) {
      on('file:preprocessor', viteBundle);
      setupVerdaccioTasks(on, { registryUrl });
      on('task', {
        startRoutingRegistry: (options) =>
          startRoutingRegistry(config.projectRoot, options ?? undefined),
        stopRoutingRegistry,
      });
      on('after:spec', async () => {
        // the suites restore it, unless they are interrupted
        delete process.env.VERDACCIO_PUBLIC_URL;
        await stopRoutingRegistry();
      });
    },
  },
  video: false,
  screenshotOnRunFailure: false,
  expose: {
    VERDACCIO_URL: registryUrl,
  },
});
