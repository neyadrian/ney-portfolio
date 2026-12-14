import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // O repositório neyadrian.github.io é publicado na raiz do domínio.
  base: '/',
  server: {
    allowedHosts: ['.monkeycode-ai.live'],
    proxy: {
      '/api/github-contributions': {
        target: 'https://github.com',
        changeOrigin: true,
        rewrite: () => '/users/neyadrian/contributions',
      },
    },
  }
})
