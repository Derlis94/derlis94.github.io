# Portafolio profesional de Derlis Escobar

Sitio estático en español para presentar mi experiencia en soporte TI, Help Desk y aplicaciones empresariales, así como mis proyectos con bases de datos. Sitio público en [derlis94.github.io](https://derlis94.github.io/).

## Funcionalidades

- Navegación por secciones, menú móvil y temas oscuro y claro con preferencia local.
- Trayectoria, formación, competencias y un caso de diagnóstico de conectividad.
- Proyectos con capturas ampliables y navegación mediante teclado. El [registro financiero](https://github.com/Derlis94/registro-ingresos-egresos) usa datos ficticios. La práctica de PostgreSQL se documenta aquí mismo.
- Contacto por correo, [GitHub](https://github.com/Derlis94) y [LinkedIn](https://www.linkedin.com/in/derlis-escobar). La versión 1.0.2 ofrece la descarga de `public/documents/CV_Derlis_Escobar_Publico_v1.2.pdf`.

## Desarrollo local

React 19, TypeScript estricto, Vite 8, Tailwind CSS 4 y Lucide React. Se requiere Node.js 24 LTS con npm 11. Desde la raíz de una copia del repositorio:

```sh
npm ci
npm run dev
```

Abrir la dirección local indicada por Vite. Detener el servidor con Ctrl+C. El contenido está en `src/data/`, los componentes en `src/components/` y las secciones en `src/sections/`.

## Validación y compilación

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm run preview
```

Las pruebas de Node.js requieren un build reciente. Comprueban las mayúsculas de las importaciones, las rutas de producción y el inventario de archivos permitidos. Al incorporar recursos nuevos, revisar también `tests/build.test.mjs`.

Vite usa `base: '/'` y genera `dist/`. Solo se copian desde `public/` el CV público, el retrato y sus variantes, el favicon, robots.txt y sitemap.xml. Las galerías importan WebP desde `src/assets/projects/`. Los JPG originales de los proyectos quedan fuera del build. Todo archivo versionado puede ser visible en el repositorio público, aunque no se copie al sitio.

## Resultados locales de Lighthouse

Medición de la fase 06 con Lighthouse 13.9.1 sobre el build servido por Vite Preview, antes del ajuste de texto de PostgreSQL. Los valores pueden variar en producción.

| Perfil | Rendimiento | Accesibilidad | Buenas prácticas | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Móvil | 100 | 100 | 100 | 100 | 1,2 s | 0 |
| Escritorio | 100 | 100 | 100 | 100 | 0,3 s | 0 |

## GitHub Pages

El flujo [deploy.yml](.github/workflows/deploy.yml) valida los pull requests hacia `main` en Ubuntu con Node.js 24. Los pull requests no suben artefactos ni publican. Un push directo a `desarrollo/v1.0` tampoco despliega.

Para la primera publicación autorizada, comprobar el resultado de **Validar y compilar** antes de integrar. En **Settings → Pages → Build and deployment**, seleccionar **GitHub Actions** antes de incorporar la nueva versión a `main`. Limitar el entorno `github-pages` a la rama `main`.

Al actualizar `main`, el flujo repite las validaciones y publica únicamente `dist/`. Para repetirlo manualmente, abrir **Actions → Portafolio en GitHub Pages → Run workflow** y seleccionar `main`. La ejecución manual requiere que el flujo ya esté en la rama predeterminada.

Verificar el resultado del job **Publicar en Pages**, la URL pública, los recursos, la navegación y la descarga del PDF. Para recuperar la versión inicial, conservar la referencia `0f8b3c0` y la configuración previa de Pages. Si se necesita volver al sitio HTML anterior, usar una rama de recuperación desde esa referencia y seleccionar su raíz como fuente de Pages, previa autorización. Para versiones posteriores con Actions, revertir el cambio mediante pull request y verificar el nuevo despliegue.

Referencias: [Vite en GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) y [flujos personalizados de Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
