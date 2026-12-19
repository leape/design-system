import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Playground only; the library itself is built with tsc (see tsconfig.build.json).
export default defineConfig({
  plugins: [react()],
  root: 'playground',
  build: {
    outDir: '../dist-playground',
    emptyOutDir: true,
    rolldownOptions: {
      input: {
        index: fileURLToPath(new URL('./playground/index.html', import.meta.url)),
        csp: fileURLToPath(new URL('./playground/csp.html', import.meta.url)),
      },
    },
  },
  preview: {
    port: 4173,
    strictPort: true,
  },
});
