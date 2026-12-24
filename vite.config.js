import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: { outDir: 'dist' },
  // Bundle the router into the prerender build so Node doesn't have to resolve its CJS/ESM entry points.
  ssr: { noExternal: ['react-router-dom', 'react-router', '@remix-run/router'] },
})
