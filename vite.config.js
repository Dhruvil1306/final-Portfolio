import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base: './' makes the build use relative asset paths, which works out of
// the box on GitHub Pages no matter what your repository is named.
export default defineConfig({
  plugins: [react()],
  base: './',
})
