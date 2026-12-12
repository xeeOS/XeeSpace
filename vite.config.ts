import { defineConfig } from 'vite'

export default defineConfig({
  // for github pages set base to '/XeeSpace/', otherwise leave it as '/'
  base: '/',
  build: {
    outDir: 'dist',
  },
})
