import { ProjectCard } from '../components/ProjectCard'
import { projects } from '../data/projects'

export function Projects() {
  return (
    <section id="proyectos" tabIndex={-1} className="border-t border-line py-12">
      <h2>Proyectos destacados</h2>
      <div className="mt-8 grid gap-6">
        {projects.map(project => <ProjectCard key={project.title} project={project} />)}
      </div>
    </section>
  )
}
