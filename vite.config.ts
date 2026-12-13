/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rollupOptions: {
      output: {
        // Том сангуудыг тусад нь салгаж browser кэшлэх боломж олгоно
        manualChunks: (id) => {
          if (!id.includes('node_modules') || id.includes('msw')) return undefined
          return /node_modules\/(react|react-dom|scheduler|react-router|react-router-dom)\//.test(
            id,
          )
            ? 'react'
            : /node_modules\/(antd|@ant-design|rc-|@rc-component)/.test(id)
              ? 'antd'
              : undefined
        },
      },
    },
    chunkSizeWarningLimit: 1100,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    testTimeout: 20000,
    env: { VITE_API_URL: 'http://localhost/api', VITE_ENABLE_MOCK: 'true', VITE_MOCK_DELAY: '0' },
  },
})
