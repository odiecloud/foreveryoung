import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

function removeModuleType() {
  return {
    name: 'remove-module-type',
    transformIndexHtml(html) {
      return html
        .replace(/<script src=/g, '<script defer src=')
        .replace(/<script type="module" crossorigin src=/g, '<script defer src=')
        .replace(/<link rel="modulepreload"[^>]+>\n?/g, '')
    }
  }
}

export default defineConfig({
  plugins: [react(), removeModuleType()],
  server: {
    port: 3000,
    hmr: true,
    headers: {
      'Cache-Control': 'no-store',
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 5000,
    rollupOptions: {
      output: {
        format: 'iife',
        name: 'ForeverYoungApp',
        inlineDynamicImports: true,
        entryFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',
      }
    }
  }
})
