import { ArrowUp } from 'lucide-react'
import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-3 py-6">
        <p className="font-semibold">Derlis Escobar<span className="text-accent">.</span></p>
        <nav aria-label="Pie de página" className="flex flex-wrap items-center gap-5 text-sm text-muted">
          <a className="link" href={'mailto:' + profile.email}>Correo</a>
          <a className="link" href={profile.github}>GitHub</a>
          <a className="link" href={profile.linkedin}>LinkedIn</a>
          <a className="link text-accent" href="#inicio">Volver al inicio <ArrowUp aria-hidden /></a>
        </nav>
      </div>
    </footer>
  )
}
