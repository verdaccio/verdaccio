import path from 'node:path';
import { build } from 'vite';
import type { Rolldown } from 'vite';
import { assert, expect, test } from 'vitest';

test('keeps package details, optional tabs and the manifest viewer behind dynamic imports', async () => {
  const { output } = (await build({
    configFile: path.resolve(import.meta.dirname, '../vite.config.mjs'),
    build: { write: false },
    logLevel: 'error',
  })) as Rolldown.RolldownOutput;
  const chunks = output.filter((file) => file.type === 'chunk');
  const lazyChunk = (modulePath: string) => {
    const chunk = chunks.find((file) =>
      file.moduleIds.some((id) => id.replaceAll('\\', '/').includes(modulePath))
    );
    assert(chunk, `Missing chunk for ${modulePath}`);
    expect(chunk.isDynamicEntry).toBe(true);
    return chunk;
  };

  const details = lazyChunk('/pages/Version/Version.mjs');
  expect(lazyChunk('/highlight.js/lib/languages/javascript.js')).toBe(details);
  const panels = [
    lazyChunk('/highlight.js/lib/languages/haskell.js'),
    lazyChunk('/components/RawViewer/RawViewer.mjs'),
    lazyChunk('/components/Dependencies/Dependencies.mjs'),
    lazyChunk('/components/Versions/Versions.mjs'),
    lazyChunk('/components/UpLinks/UpLinks.mjs'),
  ];
  for (const panel of panels) {
    expect(details.dynamicImports).toContain(panel.fileName);
  }
  expect(new Set(panels).size).toBe(panels.length);
}, 15000);
