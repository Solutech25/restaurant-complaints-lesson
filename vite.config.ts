import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // three.js is loaded on demand for the cover only, so its size is expected.
  build: { chunkSizeWarningLimit: 1000 },
});
