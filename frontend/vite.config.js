import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

import path from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: path.resolve(__dirname, "../static/react"),
    emptyOutDir: true,
    manifest: true,        // генерируем manifest.json
    rollupOptions: {
      input: path.resolve(__dirname, "src/main.jsx"),
    },
  },
});