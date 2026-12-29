import { ArrowUpRight, ChevronDown, GitBranch } from 'lucide-react'
import type { Project } from '../types/project'
import { ProjectGallery } from './ProjectGallery'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card grid min-w-0 gap-6 p-4 sm:p-7 lg:grid-cols-2 lg:items-center lg:gap-9">
      <ProjectGallery preview={project.preview} title={project.title} screenshots={project.screenshots} />
      <div className="min-w-0">
        <p className="text-sm font-semibold text-accent">{project.category}</p>
        <h3 className="mt-2 text-2xl tracking-tight">{project.title}</h3>
        <ul className="my-4 flex flex-wrap gap-2 text-sm">
          {project.technologies.map(tech =>
            <li key={tech} className="rounded-lg border border-line px-2.5 py-1">{tech}</li>)}
        </ul>
        <p className="leading-relaxed text-muted">{project.description}</p>
        <details className="group mt-3">
          <summary className="flex min-h-11 cursor-pointer items-center gap-2 text-sm font-semibold text-accent">
            Detalles del proyecto <ChevronDown aria-hidden size={17} className="group-open:rotate-180" />
          </summary>
          <ul className="mb-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
            {project.details.map(item => <li key={item}>{item}</li>)}
          </ul>
        </details>
        {project.repositoryUrl && (
          <div className="mt-2 border-t border-line pt-3">
            <a className="btn" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
              <GitBranch aria-hidden />
              Ver código en GitHub
              <ArrowUpRight aria-hidden />
              <span className="sr-only"> (se abre en una pestaña nueva)</span>
            </a>
          </div>
        )}
      </div>
    </article>
  )
}
