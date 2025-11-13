import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // Disable Vite's special public/ directory so our optional legacy sample
  // under ./public does not get served at the root and shadow /src.
  publicDir: false,
  server: { open: true },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
