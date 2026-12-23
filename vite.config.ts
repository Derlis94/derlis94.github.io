import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const cv = 'documents/CV_Derlis_Escobar_Publico_v1.1.pdf'

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'cv-publico',
      apply: 'build',
      buildStart() {
        this.emitFile({ type: 'asset', fileName: cv, source: readFileSync('public/' + cv) })
      },
    },
  ],
  // Las capturas requieren revisión antes de incorporarlas al sitio.
  build: { copyPublicDir: false },
})
