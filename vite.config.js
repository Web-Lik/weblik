import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
  server: {
    port: 5177,
    host: '127.0.0.1',
  },
  preview: {
    host: '127.0.0.1',
  },
});
