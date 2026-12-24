import { readFileSync } from 'node:fs'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const assets = [
  'documents/CV_Derlis_Escobar_Publico_v1.1.pdf',
  'profile.jpg', 'profile-448.webp', 'profile-800.webp',
  'favicon.svg', 'robots.txt', 'sitemap.xml',
]

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'recursos-publicos',
      apply: 'build',
      buildStart() {
        for (const fileName of assets) {
          this.emitFile({ type: 'asset', fileName, source: readFileSync('public/' + fileName) })
        }
      },
    },
  ],
  build: { copyPublicDir: false },
})
