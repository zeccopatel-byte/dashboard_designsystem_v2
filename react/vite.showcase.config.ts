import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Component showcase. `npm run dev` serves it; `npm run build:showcase` writes ../react-showcase
// so the static docs site serves it at /react-showcase/.
export default defineConfig({
  root: resolve(__dirname, 'showcase'),
  base: './',
  plugins: [react()],
  resolve: { alias: { '@avistar/dashboard-ds': resolve(__dirname, 'src/index.ts') } },
  build: { outDir: resolve(__dirname, '../react-showcase'), emptyOutDir: true, assetsInlineLimit: 0 },
  server: { port: 5174 },
});
