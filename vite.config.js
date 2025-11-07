import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Change `base` to '/YOUR_REPO_NAME/' when deploying to GitHub Pages (subpath).
export default defineConfig({
  plugins: [react()],
  base: '/YOUR_REPO_NAME/'
})
