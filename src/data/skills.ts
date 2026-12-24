import { CodeXml, Database, FileSpreadsheet, Headset, Monitor, PanelsTopLeft, type LucideIcon } from 'lucide-react'

type SkillGroup = { title: string; icon: LucideIcon; items: string[] }

export const skills: SkillGroup[] = [
  {
    title: 'Soporte técnico', icon: Headset,
    items: ['Diagnóstico de incidencias', 'Soporte a usuarios', 'Hardware', 'Impresoras', 'Copias de seguridad'],
  },
  {
    title: 'Sistemas operativos y redes', icon: Monitor,
    items: ['Windows 10/11', 'Linux', 'TCP/IP', 'Configuración IP', 'ipconfig'],
  },
  {
    title: 'Bases de datos', icon: Database,
    items: ['SQL', 'PostgreSQL', 'MySQL', 'SQLite', 'pgAdmin'],
  },
  {
    title: 'Programación', icon: CodeXml,
    items: ['Python', 'Java', 'C', 'JavaScript'],
  },
  {
    title: 'Desarrollo web', icon: PanelsTopLeft,
    items: ['HTML', 'CSS', 'React', 'Tailwind CSS', 'Flask'],
  },
  {
    title: 'Herramientas ofimáticas y control de versiones', icon: FileSpreadsheet,
    items: ['Microsoft Office', 'Excel', 'Google Sheets', 'Git', 'GitHub'],
  },
]
