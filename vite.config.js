// vite.config.js

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'

export default defineConfig({
  plugins: [
    vue(),
  ],

  resolve: {
    alias: {
      // Alias @ menuju folder src
      // Contoh:
      // import Button from '@/components/ui/Button.vue'
      '@': path.resolve(__dirname, './src'),
    },
  },
})

/*
Jika muncul error:
"path is not defined"

Install:
npm install -D @types/node
*/