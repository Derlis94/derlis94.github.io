import { Network } from 'lucide-react'
import { responsibilities } from '../data/experience'

export function Experience() {
  return (
    <section id="experiencia" tabIndex={-1} className="strip">
      <h2>Experiencia</h2>
      <article className="space-y-6">
        <header className="relative border-l-2 border-accent pl-5">
          <span className="text-sm font-medium text-accent">
            <time dateTime="2024-05">Mayo de 2024</time> a <time dateTime="2026-11">noviembre de 2026</time>
          </span>
          <h3 className="mt-2 text-xl">Secretario administrativo con funciones de soporte informático</h3>
          <p>Depósito de Materiales San Lázaro</p>
        </header>
        <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-accent">
          {responsibilities.map(item => <li key={item} className="pl-1">{item}</li>)}
        </ul>
        <div className="card">
          <div className="flex items-center gap-2 text-sm font-semibold text-accent">
            <Network size={19} aria-hidden /> Caso técnico
          </div>
          <h4 className="my-3 text-lg font-semibold">Recuperación de la conexión al servidor</h4>
          <p>Las computadoras habían perdido la conexión con el servidor.
            Usé <code className="font-semibold text-ink">ipconfig</code> para revisar la configuración
            de red e identifiqué un problema con las direcciones IP.</p>
          <p className="mt-3">Corregí manualmente la configuración IP de los equipos y restablecí
            la comunicación con el servidor.</p>
        </div>
      </article>
    </section>
  )
}
