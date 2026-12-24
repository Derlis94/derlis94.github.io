import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

const links = [
  ['inicio', 'Inicio'], ['sobre-mi', 'Sobre mí'], ['experiencia', 'Experiencia'],
  ['proyectos', 'Proyectos'], ['competencias', 'Competencias'], ['contacto', 'Contacto'],
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const button = useRef<HTMLButtonElement>(null)
  const Icon = open ? X : Menu

  useEffect(() => {
    const wide = matchMedia('(min-width: 64rem)')
    const close = () => setOpen(false)
    const sections = links.map(([id]) => document.getElementById(id)!)
    const update = () => {
      const top = document.querySelector('header')!.offsetHeight + 16
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const target = sections.find(section => '#' + section.id === window.location.hash)
      // Las últimas secciones pueden compartir el mismo límite de desplazamiento.
      if (bottom && window.scrollY > 0) {
        setActive(target && target.getBoundingClientRect().top >= top - 24
          ? target.id : 'contacto')
        return
      }
      const current = sections.filter(section => section.getBoundingClientRect().top <= top)
      setActive(current.at(-1)?.id ?? 'inicio')
    }
    update()
    wide.addEventListener('change', close)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    window.addEventListener('hashchange', update)
    return () => {
      wide.removeEventListener('change', close)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      window.removeEventListener('hashchange', update)
    }
  }, [])

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-page">
      <div className="wrap flex h-18 items-center gap-3 lg:h-20"
        onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}
        onKeyDown={e => {
          if (open && e.key === 'Escape') {
            setOpen(false)
            button.current?.focus()
          }
        }}>
        <a className="lg:order-[-2] mr-auto text-2xl font-extrabold tracking-tighter" href="#inicio"
          aria-label="DE. Derlis Escobar, inicio" onClick={() => setOpen(false)}>
          DE<span className="text-accent">.</span>
        </a>
        <ThemeToggle />
        <button ref={button} className="icon-button lg:hidden" aria-expanded={open}
          aria-controls="links" aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen(!open)}>
          <Icon aria-hidden />
        </button>
        <nav id="links" aria-label="Principal"
          className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[75dvh] flex-col overflow-auto border-b border-line bg-page p-5 lg:overflow-visible lg:static lg:order-[-1] lg:flex lg:flex-row lg:gap-5 lg:border-0 lg:p-0`}>
          {links.map(([id, label]) => (
            <a key={id} href={'#' + id} className="nav-link"
              aria-current={active === id ? 'location' : undefined}
              onClick={() => { setActive(id); setOpen(false) }}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
