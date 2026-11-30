import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  build: { rollupOptions: { input: {
    atelier: resolve('index.html'),
    signal: resolve('signal/index.html'),
    studio: resolve('studio/index.html'),
  } } },
})
