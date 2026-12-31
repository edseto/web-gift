import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  css: {
    transformer: 'lightningcss',
    lightningcss: { drafts: { customMedia: true } },
  },
})
