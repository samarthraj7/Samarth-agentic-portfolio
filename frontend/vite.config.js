import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    // fsevents cannot build here, so the native watcher silently misses edits
    // and the dev server goes on serving its cached copy of every module. Poll
    // instead: a project this small costs nothing to stat, and reloads work.
    watch: {
      usePolling: true,
      interval: 400,
    },
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
  },
})
