import { skills } from '../data/skills'

export function Skills() {
  return (
    <section id="competencias" tabIndex={-1} className="border-t border-line py-12">
      <h2>Competencias</h2>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ title, icon: Icon, items }) => (
          <article className="card" key={title}>
            <Icon aria-hidden />
            <h3>{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2 text-sm text-muted">
              {items.map(item => (
                <li className="rounded-lg border border-line px-2.5 py-1" key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
