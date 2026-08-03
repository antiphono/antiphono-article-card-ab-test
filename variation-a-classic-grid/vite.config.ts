import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  preview: {
    // Railway (and similar PaaS hosts) put the app behind a dynamic *.up.railway.app
    // hostname — Vite's preview server rejects unrecognized Host headers by default.
    allowedHosts: true,
  },
})
