import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base = имя репозитория на GitHub (для GitHub Pages). Замените на своё!
export default defineConfig({
  plugins: [react()],
  base: '/bruteforce-sim/',
})
