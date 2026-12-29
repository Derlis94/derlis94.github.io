# Especificación de requisitos — Portafolio profesional de Derlis Escobar

**Versión:** 1.0 · **Fecha:** 23/12/2026  
**Estado:** planificación; pendiente de aprobación para iniciar el desarrollo.  
**Destino previsto:** https://derlis94.github.io/  
**Titular:** Derlis Escobar.

## 1. Objetivo y alcance

Construir un portafolio profesional que complemente el CV ATS y permita a reclutadores y responsables de TI conocer la trayectoria de Derlis, revisar sus proyectos reales y contactarlo. La prioridad son vacantes junior de soporte técnico, Help Desk y soporte de aplicaciones, con una orientación secundaria a bases de datos y análisis de datos en Paraguay.

La primera versión será un sitio web público, estático, responsive y de una sola página, en español, con navegación por anclas. No habrá backend, autenticación, base de datos del portafolio, formulario con procesamiento de envíos, comercio electrónico ni análisis de visitas mediante rastreadores. No se publicará ningún cambio hasta la aprobación explícita del titular.

## 2. Decisiones aprobadas

| Requisito | Decisión |
|---|---|
| Stack | React, TypeScript, Tailwind CSS y Vite |
| Hosting | GitHub Pages, conservando la dirección existente |
| Idioma | Español (lang="es") |
| Identidad | Dark Tech, profesional y minimalista |
| Apariencia | Tema oscuro inicial y selector oscuro/claro |
| Fotografía | Retrato profesional real del titular |
| Animaciones | Sutiles, rápidas y desactivables según preferencias del sistema |
| Contacto | LinkedIn, GitHub, correo electrónico y CV público en PDF |
| Privacidad | Sin WhatsApp, número telefónico, dirección exacta ni CV privado |
| Arquitectura | Componentes modulares, contenido tipado en archivos locales |

## 3. Identidad visual y experiencia de usuario

### 3.1 Sistema visual

- Tema oscuro: fondo #0B1320; superficies #142337; acento #6EE7C1; texto #F5F8FB; texto secundario #AABDD0.
- Tema claro propuesto: fondo #F5F7FA; superficies #FFFFFF; acento #087A60; texto #162333; texto secundario #526173. Ajustar el contraste tras probarlo, sin cambiar la identidad.
- Tipografía: Inter para interfaz y textos; JetBrains Mono únicamente para detalles técnicos o código. Preferir archivos de fuente locales si se incluyen, con fuentes del sistema como respaldo.
- Contenedores de ancho máximo aproximado 1120–1200 px, márgenes fluidos y jerarquía visual consistente. Evitar fondos excesivamente luminosos, efectos de videojuegos, habilidades porcentuales y adornos que no comuniquen información.
- Fotografía real en el Hero, con encuadre de cabeza y hombros, iluminación cuidada y fondo profesional. No inventar una fotografía del titular. Mientras falte el recurso, utilizar sus iniciales en la vista previa de desarrollo.
- Transiciones de 150–250 ms para cambios de estado, entrada suave y hover discreto. Desactivar movimiento no esencial con prefers-reduced-motion. Evitar animaciones de fondo permanentes.

### 3.2 Tema

El tema oscuro será la primera apariencia si no existe una elección previa. Un botón accesible con etiqueta clara permite elegir el tema claro u oscuro; guardar la elección localmente cuando el navegador lo permita. Si el almacenamiento está deshabilitado, el sitio seguirá funcionando. Ambos modos deben mantener contraste y jerarquía de lectura.

### 3.3 Wireframe de escritorio

```text
┌──────────────────────────────────────────────────────────┐
│ DE.    Sobre mí  Experiencia  Proyectos  Competencias  ◐ │
├──────────────────────────────────────────────────────────┤
│ DERLIS ESCOBAR                 FOTOGRAFÍA PROFESIONAL    │
│ Soporte TI & bases de datos   Retrato, no stock         │
│ Perfil breve y objetivo                                │
│ [Ver proyectos] [Descargar CV]  GitHub / LinkedIn        │
├──────────────────────────────────────────────────────────┤
│ SOBRE MÍ                          FORMACIÓN             │
├──────────────────────────────────────────────────────────┤
│ EXPERIENCIA                     LOGRO TÉCNICO            │
├──────────────────────────────────────────────────────────┤
│ PROYECTOS                                                │
│ Registro financiero              PostgreSQL / CSV        │
├──────────────────────────────────────────────────────────┤
│ COMPETENCIAS TÉCNICAS                                    │
│ Soporte · Redes · Datos · Programación · Herramientas    │
├──────────────────────────────────────────────────────────┤
│ CONTACTO: Correo · LinkedIn · GitHub · CV público         │
├──────────────────────────────────────────────────────────┤
│ Derlis Escobar                               Inicio ↑   │
└──────────────────────────────────────────────────────────┘
```

En teléfonos, apilar los bloques, preservar el orden de lectura, mostrar menú desplegable accesible y botones cómodos de pulsar.

## 4. Requisitos funcionales

| ID | Requisito | Prioridad | Criterio de aceptación |
|---|---|---|---|
| RF-01 | Navegación por anclas y menú móvil | Alta | Todos los destinos existen; el menú se abre, cierra y admite teclado. |
| RF-02 | Hero con nombre, especialidad, foto y acciones | Alta | Se identifica a Derlis y su objetivo en la primera pantalla; acciones funcionales. |
| RF-03 | Sobre mí y formación | Alta | Datos reales y carrera claramente descrita como promovido al tercer año. |
| RF-04 | Experiencia profesional | Alta | Cargo real, empresa, período, responsabilidades y caso de conectividad comprobable. |
| RF-05 | Proyectos destacados | Alta | Al menos dos tarjetas reales, con descripción, tecnología y estado; solo enlaces verificados. |
| RF-06 | Competencias | Alta | Habilidades organizadas por categoría, sin porcentajes ni niveles inventados. |
| RF-07 | Contacto | Alta | Enlace mailto al correo aprobado, perfil de GitHub, LinkedIn público verificado y descarga del PDF público. |
| RF-08 | Descarga del CV | Alta | Abre o descarga CV_Derlis_Escobar_Publico_v1.1.pdf; no contiene teléfono; nunca se publica la versión privada. |
| RF-09 | Selector de tema | Alta | Ambos temas funcionales y elección persistente cuando se dispone de almacenamiento local. |
| RF-10 | Diseño adaptable | Alta | Navegación y contenido correctos en móvil, tablet y escritorio sin desplazamiento horizontal. |
| RF-11 | Footer | Media | Identidad, enlaces útiles y acción de regresar al inicio. |
| RF-12 | Detalle de proyectos | Media | Información ampliable o sección accesible con responsabilidades y funcionalidades, sin inventar resultados. |

## 5. Contenido definitivo de la primera versión

### Inicio

- Nombre: Derlis Escobar.
- Título: **Soporte TI y bases de datos**.
- Subtítulo: Estudiante de Ingeniería en Informática, promovido al tercer año, con experiencia en soporte de sistemas empresariales y resolución de incidencias técnicas.
- Ubicación pública: Mariano Roque Alonso, Paraguay. Disponibilidad a tiempo completo y modalidad presencial.
- Acciones principales: Ver proyectos y Descargar CV.
- Enlaces sociales: GitHub y LinkedIn únicamente con destinos reales; correo electrónico en contacto.

### Sobre mí y formación

Perfil técnico-administrativo con más de dos años de experiencia laboral. Actualmente orientado al soporte TI, aplicaciones empresariales y bases de datos. Universidad de Gran Asunción, Ingeniería en Informática (2025–actualidad; segundo año concluido, promovido al tercero). Formación complementaria: Iniciación al Desarrollo con IA, Big School, marzo de 2026 (sin afirmar certificación no confirmada). La formación secundaria puede mantenerse en el CV, sin necesidad de duplicar todo el CV en la web.

### Experiencia

**Depósito de Materiales San Lázaro — Secretario administrativo con funciones de soporte informático, mayo de 2024 a noviembre de 2026.**

- Soporte operativo a tres usuarios del sistema de facturación interno desarrollado en Java.
- Resolución de incidencias de acceso, impresión y correlatividad de comprobantes.
- Mantenimiento preventivo de tres equipos, limpieza, sustitución de componentes y optimización del sistema operativo.
- Configuración de impresoras, cambio de tóner, respaldos en disco externo y reportes con Excel.
- Gestión administrativa, facturación, inventario y control de movimientos.

**Caso técnico:** restablecimiento de la conectividad entre estaciones de trabajo y servidor mediante diagnóstico con ipconfig y corrección manual de la configuración IP. Describir el problema, el diagnóstico, la solución y el resultado conocido; no divulgar direcciones IP internas, datos empresariales ni detalles sensibles. No afirmar tiempos de resolución, porcentajes de mejora ni resultados no medidos.

### Proyectos

| Proyecto | Descripción | Tecnologías | Estado |
|---|---|---|---|
| Registro de ingresos y egresos | Aplicación web para registrar, editar, eliminar, consultar y filtrar movimientos financieros. | Python, Flask, SQLite | Proyecto personal con [repositorio público](https://github.com/Derlis94/registro-ingresos-egresos) |
| Importación de datos a PostgreSQL | Creación de tablas y carga de datos desde CSV con consultas SQL. | PostgreSQL, SQL, CSV, pgAdmin | Práctica técnica sin repositorio independiente |
| Portafolio profesional | Sitio responsive y modular de presentación profesional. | React, TypeScript, Tailwind CSS, Vite | Incluir como proyecto cuando esté implementado |

No usar datos de producción, credenciales, registros reales de clientes ni capturas que revelen información privada. Las capturas originales del software deberán validarse antes de incorporarlas. No enlazar a repositorios inexistentes: mientras estén pendientes, mostrar estado textual. Un proyecto futuro de laboratorio de soporte y redes queda fuera del alcance inicial hasta que exista.

### Competencias

- Soporte técnico: diagnóstico y resolución de incidencias, soporte a usuarios, mantenimiento de hardware, impresoras, copias de seguridad.
- Sistemas y redes: Windows 10/11, Linux, TCP/IP, configuración IP e ipconfig.
- Bases de datos: SQL, PostgreSQL, MySQL, SQLite, pgAdmin; SELECT, FROM, JOIN, WHERE, ORDER BY.
- Programación: Python, Java, C, JavaScript.
- Desarrollo web: HTML, CSS, React, Tailwind CSS, Flask. TypeScript y Vite se incluirán como tecnologías del portafolio después de realizarlo, no como experiencia profesional ya demostrada.
- Herramientas: Git, GitHub, Microsoft Office, Excel (fórmulas y tablas dinámicas), Google Sheets.

### Contacto

- Correo: derlisaeb@gmail.com.
- GitHub: https://github.com/Derlis94 (cuenta del titular).
- LinkedIn: enlace público pendiente. El enlace anterior a la pantalla de configuración no se usará.
- CV: CV_Derlis_Escobar_Publico_v1.1.pdf, preparado sin teléfono.
- Exclusión expresa: WhatsApp, número telefónico, dirección exacta y documento de identidad.

## 6. Arquitectura técnica

Proyecto estático con React + TypeScript y Vite. Tailwind CSS organiza los estilos y los tokens compartidos. No se requiere React Router, Redux, servicios de base de datos ni backend. Usar componentes tipados y contenidos separados de la presentación. Mantener dependencias al mínimo: Lucide React para iconos, CSS para animaciones sutiles; Motion solo si aporta valor y se aprueba. Usar versiones compatibles verificadas al iniciar el desarrollo, fijadas en el lockfile.

### Estructura de referencia

```text
Derlis94.github.io/
├── public/
│   ├── images/
│   │   ├── profile.webp                 # retrato autorizado, pendiente
│   │   └── projects/                   # capturas autorizadas, cuando existan
│   ├── documents/
│   │   └── CV_Derlis_Escobar_Publico_v1.1.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── ThemeToggle.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── ProjectCard.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   ├── data/
│   │   ├── profile.ts
│   │   ├── experience.ts
│   │   ├── projects.ts
│   │   └── skills.ts
│   ├── hooks/
│   │   └── useTheme.ts
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .github/workflows/deploy.yml
├── .gitignore
├── index.html
├── package.json
├── [lockfile]
├── vite.config.ts
├── tsconfig.json
└── README.md
```

Modelo de datos: perfil con nombre, titular, introducción, ubicación y contactos verificados; experiencia con empresa, cargo, período y responsabilidades; proyecto con identificador, título, descripción, tecnologías, estado y enlaces opcionales; competencia con categoría y herramientas. Los enlaces ausentes se omiten: no usar enlaces con "#" sin significado.

## 7. Requisitos no funcionales

| ID | Requisito | Criterio |
|---|---|---|
| RNF-01 | Accesibilidad | Objetivo WCAG 2.2 AA en aspectos aplicables: HTML semántico, orden lógico, etiquetas, contraste normal 4,5:1 cuando corresponda, navegación por teclado, foco visible, alt apropiado y reducción de movimiento. Validación automática y manual; no afirmar conformidad certificada. |
| RNF-02 | Rendimiento | Comprimir el retrato y capturas; evitar video, dependencias y recursos innecesarios. Carga diferida donde sea útil. Objetivo de prueba Lighthouse móvil >= 90 en rendimiento, accesibilidad y buenas prácticas, sujeto a medición real. |
| RNF-03 | Responsive | Probar desde 360 px hasta 1440 px o más, sin solapamientos, fuentes ilegibles ni desbordes. |
| RNF-04 | SEO | Título y descripción personalizados, lang es, un h1, jerarquía h2/h3, URL canónica cuando se publique, favicon y metadatos para compartir. |
| RNF-05 | Mantenibilidad | Tipos explícitos, componentes reutilizables, datos separados y README en español. Ejecutar comprobación de tipos, lint y build de producción. |
| RNF-06 | Privacidad y seguridad | No almacenar secretos, datos de contacto privados, archivos de clientes ni CV con teléfono en el repositorio público o en dist. No añadir rastreo ni servicios externos sin aprobación. |
| RNF-07 | Compatibilidad | Comprobar navegadores actuales de escritorio y móvil disponibles (Chrome, Edge/Firefox y Safari si existe acceso); documentar cualquier prueba no realizada. |
| RNF-08 | Publicación | El sitio existente permanece accesible hasta que se apruebe el nuevo. Publicación reversible con Git y validación de la ruta, los assets, los enlaces y el PDF en la URL final. |

## 8. Plan de trabajo y entregables

1. Preparación: verificar Node.js y Git, confirmar acceso y rama actual del repositorio; preparar proyecto en rama de desarrollo o copia local, conservar versión anterior.
2. Base: crear el proyecto Vite + React/TS, Tailwind, tokens y estructura modular; implementar navegación, selector de tema y componentes compartidos.
3. Contenido: Hero, Sobre mí, Experiencia, Proyectos, Competencias, Contacto y Footer. Integrar foto y CV público cuando estén disponibles.
4. Calidad: revisar escritorio, móvil y tablet; navegación, foco, ambos temas, enlaces, PDF, contraste, responsive y reduced motion. Ejecutar build, lint, comprobación de tipos y mediciones disponibles.
5. Entrega de vista previa: presentar el sitio al titular, recoger ajustes y obtener aprobación de publicación.
6. Publicación: revisar configuración existente de GitHub Pages, preparar workflow de compilación y publicación de Vite según la configuración vigente, preservar historial y posibilidad de revertir; comprobar la URL pública.
7. Continuidad: organizar GitHub y publicar proyectos sanitizados con README y capturas autorizadas; optimizar LinkedIn; actualizar después CV 1.2 con los enlaces verificados.

**Entregables:** código fuente del portafolio, README de ejecución local y publicación, build validado, CV público integrado, lista de pruebas y, previa aprobación y acceso, sitio publicado en la dirección existente.

## 9. Criterios de finalización de la versión 1.0

- [ ] Todas las secciones contienen contenido real y revisado; no quedan textos de plantilla.
- [ ] La fotografía profesional real está autorizada e integrada.
- [ ] Tema oscuro y claro funcionales, con persistencia local cuando sea posible.
- [ ] Menú y navegación funcionan con mouse, teclado y pantalla táctil.
- [ ] Los proyectos muestran únicamente enlaces comprobados o estado de publicación.
- [ ] PDF público disponible; no hay número telefónico ni CV privado en repositorio/build.
- [ ] GitHub y correo funcionan; LinkedIn solo utiliza URL pública confirmada.
- [ ] Build, lint y verificación de tipos pasan; se registran pruebas visuales y de accesibilidad.
- [ ] Se obtiene aprobación explícita de publicación y se verifica el sitio final en línea.

## 10. Pendientes y decisiones asumidas

**Pendientes del titular:** enviar fotografía real, proporcionar URL pública de LinkedIn y aprobar vista previa final. Se mantienen las capturas autorizadas. Solo se prevén dos repositorios, derlis94.github.io y registro-ingresos-egresos. El proyecto financiero cuenta con un repositorio público verificado. Confirmar que se mantiene el correo aprobado y el CV público v1.1 antes de publicar.

**Decisiones técnicas propuestas (no bloquean el inicio):** paleta del tema claro, persistencia local de tema, tipografías Inter y JetBrains Mono, CSS como primera opción de animación y uso de GitHub Actions tras revisar la configuración existente. No se crearán cuentas, instalarán dependencias, modificarán archivos del sitio ni publicarán cambios durante esta fase de planificación.
