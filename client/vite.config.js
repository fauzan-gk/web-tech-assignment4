import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite + React client. /api requests are forwarded to the Express server.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    proxy: {
      '/api': 'http://127.0.0.1:5000',
    },
  },
})
