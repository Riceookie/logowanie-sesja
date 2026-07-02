import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base pod GitHub Pages (project site): https://<user>.github.io/logowanie-sesja/
export default defineConfig({
  plugins: [react()],
  base: '/logowanie-sesja/',
})
