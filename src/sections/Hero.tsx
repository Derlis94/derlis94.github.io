import { ArrowDown, ArrowUpRight, BriefcaseBusiness, Download, GitBranch, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'

export function Hero() {
  return (
    <section id="inicio" tabIndex={-1} className="wrap hero">
      <div className="intro">
        <p className="eyebrow flex items-center gap-2"><MapPin size={16} aria-hidden /> Mariano Roque Alonso, Paraguay</p>
        <h1 className="mt-6 text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.05] font-bold tracking-[-.06em]">
          Derlis Escobar<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 text-[clamp(1.25rem,2.45vw,2.25rem)] font-semibold tracking-tight text-accent">
          Soporte TI y Bases de Datos
        </p>
        <p className="mt-5 max-w-[50ch] text-base leading-relaxed text-muted lg:text-lg">
          Estudiante de Ingeniería en Informática, promovido al tercer año, con más de dos años de experiencia en gestión administrativa y soporte a sistemas empresariales. Interesado en la resolución de incidencias técnicas y las bases de datos.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#proyectos" className="btn primary">Ver proyectos <ArrowDown aria-hidden /></a>
          <a href={profile.cv} download className="btn"><Download aria-hidden /> Descargar CV</a>
        </div>
        <div className="mt-6 flex flex-wrap gap-x-5 text-sm text-muted">
          <a className="link" href={profile.github}><GitBranch aria-hidden /> GitHub <ArrowUpRight size={14} aria-hidden /></a>
          <a className="link" href={profile.linkedin}><BriefcaseBusiness aria-hidden /> LinkedIn <ArrowUpRight size={14} aria-hidden /></a>
          <a className="link" href={'mailto:' + profile.email}><Mail aria-hidden /> {profile.email}</a>
        </div>
      </div>
      <div className="portrait">
        <img
          src="/profile-800.webp"
          srcSet="/profile-448.webp 448w, /profile-800.webp 800w"
          sizes="(max-width: 767px) 224px, (max-width: 1200px) 31vw, 384px"
          width={800} height={1000} fetchPriority="high"
          alt="Retrato de Derlis Escobar"
          className="size-full rounded-3xl object-cover object-top"
        />
        <span className="status">Disponible a tiempo completo</span>
      </div>
    </section>
  )
}
