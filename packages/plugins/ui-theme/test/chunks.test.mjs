import { build } from 'vite';
import { expect, test } from 'vitest';

test('keeps package details, optional tabs and the manifest viewer behind dynamic imports', async () => {
  const { output } = await build({ build: { write: false }, logLevel: 'error' });
  const chunks = output.filter((file) => file.type === 'chunk');
  const lazyChunk = (modulePath) => {
    const chunk = chunks.find((file) =>
      file.moduleIds.some((id) => id.replaceAll('\\', '/').includes(modulePath))
    );
    expect(chunk?.isDynamicEntry).toBe(true);
    return chunk;
  };

  const details = lazyChunk('/pages/Version/Version.mjs');
  expect(lazyChunk('/highlight.js/')).toBe(details);
  const panels = [
    lazyChunk('/@microlink/react-json-view/'),
    lazyChunk('/components/Dependencies/Dependencies.mjs'),
    lazyChunk('/components/Versions/Versions.mjs'),
    lazyChunk('/components/UpLinks/UpLinks.mjs'),
  ];
  for (const panel of panels) {
    expect(details.dynamicImports).toContain(panel.fileName);
  }
  expect(new Set(panels).size).toBe(panels.length);
}, 15000);
