import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    hmr: {
      overlay: false
    },
    watch: {
      usePolling: true,
      interval: 100
    },
    // Prevent the browser from caching the preview script
    headers: {
      'Cache-Control': 'no-store',
    }
  },
  optimizeDeps: {
    force: true
  }
});
