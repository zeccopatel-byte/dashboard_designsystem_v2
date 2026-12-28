import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { relative, resolve } from 'node:path';

const assetsDir = resolve(__dirname, 'src/assets');
const isAsset = (id: string) => /\.(png|svg|jpe?g|webp)$/.test(id);

// Library build: one ES module. Images stay as files (dist/assets) and are imported by path, so the
// consumer's bundler fingerprints them instead of inlining megabytes of base64. CSS ships separately
// as dist/styles.css (scripts/copy-static.mjs) and is imported once by the app.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    lib: {
      entry: resolve(__dirname, 'src/index.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: (id, importer) => ['react', 'react-dom', 'react/jsx-runtime', 'react-dom/client'].includes(id) || (isAsset(id) && !!importer),
      output: {
        paths: id => (isAsset(id) ? './assets/' + relative(assetsDir, resolve(assetsDir, id.startsWith('.') ? id : relative(assetsDir, id))).replace(/\\/g, '/') : id),
      },
    },
  },
});
