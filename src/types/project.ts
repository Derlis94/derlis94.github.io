export type Screenshot = {
  src: string
  alt: string
  caption: string
}

type ProjectInfo = {
  title: string
  technologies: string[]
}

export type Project = ProjectInfo & {
  category: string
  repositoryStatus?: string
  description: string
  details: string[]
  preview: string
  screenshots: [Screenshot, ...Screenshot[]]
}

export type DraftProject = ProjectInfo & { status: 'En desarrollo' }
