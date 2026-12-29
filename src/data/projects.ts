import resumenPreview from '../assets/projects/resumen-preview.webp'
import postgresPreview from '../assets/projects/postgresql-preview.webp'
import resumen from '../assets/projects/resumen.webp'
import nuevo from '../assets/projects/nuevo.webp'
import filtros from '../assets/projects/filtros.webp'
import postgres from '../assets/projects/postgresql.webp'
import type { DraftProject, Project } from '../types/project'

export const projects: Project[] = [
  {
    title: 'Registro de ingresos y egresos',
    category: 'Proyecto personal',
    repositoryUrl: 'https://github.com/Derlis94/registro-ingresos-egresos',
    preview: resumenPreview,
    technologies: ['Python', 'Flask', 'SQLite', 'Jinja'],
    description: 'Aplicación web para registrar, consultar, editar y eliminar movimientos financieros. El resumen de caja calcula los ingresos y egresos en guaraníes.',
    details: [
      'Búsqueda por texto y filtros por tipo de movimiento, mes y rango de fechas.',
      'Validación de importes positivos y formato monetario en guaraníes.',
      'Vistas con plantillas Jinja y almacenamiento en SQLite. Las capturas muestran datos ficticios.',
    ],
    screenshots: [
      { src: resumen, caption: 'Resumen de caja', alt: 'Panel con saldo, ingresos, egresos y movimientos en guaraníes' },
      { src: nuevo, caption: 'Nuevo movimiento', alt: 'Formulario con fecha, tipo de movimiento, concepto y monto' },
      { src: filtros, caption: 'Búsqueda y filtros', alt: 'Listado de movimientos con filtros de texto, tipo, mes y fechas' },
    ],
  },
  {
    title: 'Importación de datos a PostgreSQL',
    category: 'Práctica técnica',
    preview: postgresPreview,
    technologies: ['PostgreSQL', 'SQL', 'CSV', 'pgAdmin'],
    description: 'Creación de tablas en PostgreSQL e importación de datos desde archivos CSV. Uso de pgAdmin para consultar los datos con SQL.',
    details: [
      'Preparación de las tablas de destino y carga de los datos del CSV.',
      'Consulta de los datos importados desde el editor SQL de pgAdmin.',
    ],
    screenshots: [
      { src: postgres, caption: 'Consulta en pgAdmin', alt: 'Editor SQL, resultados de la consulta y árbol de objetos de PostgreSQL' },
    ],
  },
]

export const portfolioDraft: DraftProject = {
  title: 'Portafolio profesional',
  technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
  status: 'En desarrollo',
}
