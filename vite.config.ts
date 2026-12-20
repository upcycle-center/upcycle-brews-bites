import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served from the custom domain (www.upcyclebrews.com) at the root, via
  // the CNAME file in public/ — not under the /upcycle-brews-bites/ project
  // page path.
  base: '/',
})
