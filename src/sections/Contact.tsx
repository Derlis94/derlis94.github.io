import { ArrowUpRight, Download, GitBranch, Mail } from 'lucide-react'
import { profile } from '../data/profile'

export function Contact() {
  return (
    <section id="contacto" tabIndex={-1} className="strip">
      <h2>Contacto</h2>
      <div className="card min-w-0">
        <h3 className="mt-0 flex items-center gap-3">
          <span className="size-2 shrink-0 rounded-full bg-accent" /> Disponible a tiempo completo
        </h3>
        <p>Busco oportunidades presenciales en soporte TI, Help Desk y soporte de aplicaciones en Paraguay.</p>
        <a className="link my-4 gap-3 font-semibold text-accent hover:underline sm:text-xl" href={'mailto:' + profile.email}>
          <Mail size={20} aria-hidden /> {profile.email}
        </a>
        <div className="flex flex-wrap gap-3">
          <a className="btn" href={profile.github}><GitBranch aria-hidden /> GitHub <ArrowUpRight aria-hidden /></a>
          <a className="btn" href={profile.cv} download><Download aria-hidden /> Descargar CV <span className="font-normal text-muted">PDF · v1.1</span></a>
        </div>
      </div>
    </section>
  )
}
