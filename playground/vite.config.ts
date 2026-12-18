import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    // The linked library has its own node_modules, so without this the app would load React twice.
    dedupe: ['react', 'react-dom']
  },
  build: {
    outDir: 'build'
  }
})
