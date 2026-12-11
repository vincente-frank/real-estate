import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // base for github pages
  base: '/real-estate/',
  server:{
    allowedHosts: ['climate-anime-pulse.ngrok-free.dev'],
  }
})
