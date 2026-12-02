import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      // Páginas estáticas: além da SPA principal, geramos HTML real para
      // /privacidade/ e /termos/ (exigência do Google OAuth consent screen,
      // que precisa de HTTP 200 com conteúdo nessas URLs).
      input: {
        main: resolve(__dirname, 'index.html'),
        privacidade: resolve(__dirname, 'privacidade/index.html'),
        termos: resolve(__dirname, 'termos/index.html'),
      },
    },
  },
})
