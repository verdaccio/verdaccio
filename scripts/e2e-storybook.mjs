import cypress from 'cypress';
import path from 'node:path';
import { preview } from 'vite';

const root = path.resolve(import.meta.dirname, '..');
const server = await preview({
  configFile: false,
  root: path.join(root, 'packages/ui-components'),
  build: { outDir: 'storybook-static' },
  preview: { host: '127.0.0.1', port: 0 },
});

try {
  const result = await cypress.run({
    project: root,
    configFile: 'cypress.storybook.config.mjs',
    config: {
      baseUrl: server.resolvedUrls.local[0],
    },
  });
  if (result.status === 'failed' || result.totalFailed > 0) process.exitCode = 1;
} finally {
  await server.close();
}
