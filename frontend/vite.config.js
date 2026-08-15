import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  // Target the API through a dev proxy so the browser never faces CORS.
  // Set VITE_API_TARGET in frontend/.env to switch backends (e.g. a local one).
  const env = loadEnv(mode, process.cwd(), '')
  const apiTarget = env.VITE_API_TARGET || 'http://localhost:4000'

  return {
    plugins: [react()],
    server: {
      port: 3000,
      hmr: true,
      headers: {
        'Cache-Control': 'no-store',
      },
      proxy: {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      chunkSizeWarningLimit: 5000,
    },
  }
})
