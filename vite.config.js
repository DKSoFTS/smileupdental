import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from https://dksofts.github.io/smileupdental/ — the printed QR code points here,
// so keep this base path unless the site moves to a custom domain (then use '/').
export default defineConfig({
  base: '/smileupdental/',
  plugins: [react(), tailwindcss()],
})
