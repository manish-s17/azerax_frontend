import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  server: {
    host: true,
    port: 5173,

    // In dev mode, proxy /api and /uploads to the Rust backend
    // so you don't need CORS headers or a separate API URL
    proxy: {
      '/api':        { target: 'http://localhost:4000', changeOrigin: true },
      '/uploads':    { target: 'http://localhost:4000', changeOrigin: true },
      '/manga-pages':{ target: 'http://localhost:4000', changeOrigin: true },
      '/images':     { target: 'http://localhost:4000', changeOrigin: true },
    },
  },

  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
