# AGENTS.md — Portafolio profesional de Derlis Escobar

## Objetivo del repositorio

Desarrollar el portafolio profesional de Derlis Escobar para soporte TI, Help Desk y bases de datos. El destino aprobado es https://derlis94.github.io/. El sitio existente debe mantenerse operativo hasta que Derlis apruebe explícitamente la nueva versión.

Consulta `docs/requisitos.md` (la especificación v1.0 del proyecto) antes de implementar funcionalidades. Si el archivo no existe o hay una diferencia entre requisitos, solicita aclaración; no inventes datos.

## Stack y arquitectura

- React + TypeScript + Vite + Tailwind CSS.
- npm como gestor de dependencias; mantener `package-lock.json` en el repositorio.
- Usar una versión LTS de Node.js compatible con las dependencias del proyecto (preferencia: Node.js 24 LTS). Verificar versiones y los requisitos oficiales antes de instalar dependencias.
- Sitio de una sola página, en español, estático y responsive, orientado a GitHub Pages.
- Componentes reutilizables en `src/components/`, secciones en `src/sections/`, datos tipados en `src/data/` y tipos compartidos en `src/types/`.
- No agregar backend, bases de datos, autenticación, Redux, router, analítica, formularios con servicio externo ni dependencias no necesarias.
- CSS/Tailwind para animaciones sutiles; usar Lucide React si se aprueba su inclusión. Preferir dependencias locales del proyecto, no paquetes globales.

## Diseño y contenido

- Dark Tech profesional, modo oscuro predeterminado y selector oscuro/claro con persistencia local si es posible.
- Oscuro: #0B1320 fondo, #142337 superficies, #6EE7C1 acento, #F5F8FB texto, #AABDD0 secundario.
- Claro: #F5F7FA fondo, #FFFFFF superficies, #087A60 acento, #162333 texto y #526173 secundario. Verificar contraste de colores.
- Tipografía Inter y respaldo del sistema; JetBrains Mono solamente cuando aporte valor.
- Secciones: Inicio, Sobre mí, Experiencia, Proyectos, Competencias, Contacto y Footer.
- Usar únicamente experiencias, habilidades y proyectos confirmados. No inventar certificaciones, porcentajes de dominio, testimonios, números de impacto ni experiencia laboral.
- No inventar el retrato: hasta que exista fotografía autorizada, utilizar iniciales. Tampoco crear capturas falsas de los proyectos.
- GitHub, LinkedIn y correo solamente con destinos reales; omitir enlaces pendientes. Perfiles confirmados de [LinkedIn](https://www.linkedin.com/in/derlis-escobar) y [GitHub](https://github.com/Derlis94).
- Descargar exclusivamente `public/documents/CV_Derlis_Escobar_Publico_v1.2.pdf` cuando exista. No publicar número telefónico, WhatsApp, CV privado, dirección exacta, credenciales, archivos de clientes ni datos internos de la empresa.

## Seguridad del repositorio y flujo de trabajo

1. Antes de la primera tarea o de cambios importantes, verificar `git status --short --branch`, la rama actual, el remoto (sin revelar credenciales) y los archivos existentes.
2. Trabajar en una rama de desarrollo autorizada, preferentemente `desarrollo/v1.0`, no directamente en `main`. Si no existe o hay cambios previos no reconocidos, informar y pedir instrucciones.
3. Inspeccionar el sitio legado. Para inicializar Vite en un repositorio no vacío, primero proponer un enfoque seguro: usar una carpeta temporal vacía o planificar una migración explícita. Nunca ejecutar generadores con opciones de sobrescritura ni borrar contenido existente sin aprobación.
4. Trabajar una fase a la vez. Presentar el alcance, archivos previstos y criterios de aceptación; ejecutar solo la tarea aprobada.
5. Respetar cambios del usuario. No usar comandos destructivos (por ejemplo, reset --hard, clean -fd, borrados recursivos) ni reescribir historial sin autorización expresa.
6. No hacer commits, push, cambiar configuración de GitHub Pages, crear despliegues ni fusionar ramas sin autorización expresa. No publicar hasta aprobación de la versión final.
7. No modificar configuración global del equipo ni instalar paquetes globales sin necesidad y permiso. Si se requieren dependencias nuevas, explicar motivo y solicitar aprobación antes de incorporarlas.

## Calidad y verificación

- TypeScript estricto; evitar `any` innecesario. Priorizar claridad y componentes pequeños.
- HTML semántico, un H1, navegación por teclado, foco visible, texto alternativo adecuado y contraste. Respetar `prefers-reduced-motion`. Probar móvil, tablet y escritorio (desde 360 px).
- Comprobar temas, navegación, menú móvil, destinos de enlaces y CV público; no declarar pruebas no ejecutadas.
- Cuando existan scripts, verificar `npm run lint`, comprobación de tipos (por ejemplo `npx tsc --noEmit` o script configurado) y `npm run build`. Si aún no existe un script, informar, no simular éxito.
- Tras implementación, revisar `git diff`, archivos no rastreados y ausencia de datos privados en los artefactos públicos. Mantener README con requisitos, comandos de desarrollo local y publicación.
- Asegurar que el proyecto compile para la ruta real de GitHub Pages sin modificar el sitio publicado durante la fase local.

## Forma de responder a Derlis

Responder en español. Explicar brevemente qué se propone y por qué. Al finalizar cada tarea, enumerar archivos modificados, verificaciones realmente ejecutadas, problemas pendientes y próximo paso. Si aparece un error, mostrarlo claramente y proponer una solución concreta. Cuando la tarea requiera acción manual de Derlis, indicar los pasos específicos para Windows.
