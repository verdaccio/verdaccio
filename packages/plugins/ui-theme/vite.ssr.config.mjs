import { defineConfig } from 'vite';

// Ship a self-contained Node entry outside of the public assets.
export default defineConfig({
  publicDir: false,
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  ssr: { noExternal: true },
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'server',
    minify: true,
    rolldownOptions: { output: { entryFileNames: 'entry-server.mjs' } },
  },
});
