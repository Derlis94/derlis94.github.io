# Portafolio de Derlis Escobar

Base local en React, TypeScript, Tailwind CSS, Lucide React y Vite.
Usar Node.js 24 LTS y npm 11 desde la raíz del repositorio.

## Desarrollo

1. Instalar las versiones de package-lock.json con npm ci.
2. Ejecutar npm run dev y abrir la URL local indicada por Vite.
3. Ejecutar npm run lint, npm run typecheck y npm run build.
4. Revisar dist con npm run preview. Detener el servidor con Ctrl+C.

## Recursos y publicación

Vite sirve public en desarrollo. Mantener el servidor local.
La compilación incluye solo public/profile.jpg y el CV público v1.1 de public/documents.
Las galerías importan copias WebP desde src/assets/projects. Los JPG originales se conservan en public/images/projects y no se copian a dist.

La ruta base es / para https://derlis94.github.io/. Antes de publicar se
requieren revisión de dist, confirmación de la configuración de GitHub Pages
y aprobación explícita. Estos comandos no despliegan el sitio.
