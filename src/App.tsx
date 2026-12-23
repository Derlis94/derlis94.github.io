import { Database, Wallet } from 'lucide-react'
import { Navbar } from './components/Navbar'
import { Hero } from './sections/Hero'
import { profile } from './data/profile'

export default function App() {
  return (
    <>
      <a href="#inicio" className="sr-only focus:not-sr-only">Saltar al contenido</a>
      <Navbar />
      <main>
        <Hero />
        <div className="wrap">
          <section id="sobre-mi" tabIndex={-1} className="strip">
            <h2>Sobre mí</h2>
            <p>Estudio en la Universidad de Gran Asunción. Me interesa el soporte de aplicaciones y el trabajo con bases de datos.</p>
          </section>
          <section id="experiencia" tabIndex={-1} className="strip">
            <h2>Experiencia</h2>
            <p>Secretario administrativo con funciones de soporte informático en Depósito de Materiales San Lázaro, de mayo de 2024 a noviembre de 2026.</p>
          </section>
          <section id="proyectos" tabIndex={-1} className="strip">
            <h2>Proyectos</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="card"><Wallet aria-hidden /><h3>Registro de ingresos y egresos</h3><p>Python · Flask · SQLite</p></article>
              <article className="card"><Database aria-hidden /><h3>Importación de datos a PostgreSQL</h3><p>SQL · CSV · pgAdmin</p></article>
            </div>
          </section>
          <section id="competencias" tabIndex={-1} className="strip">
            <h2>Competencias</h2>
            <p>Soporte a usuarios, mantenimiento de equipos, configuración de redes TCP/IP y consultas SQL.</p>
          </section>
          <section id="contacto" tabIndex={-1} className="strip">
            <h2>Contacto</h2>
            <a className="link text-accent underline underline-offset-4" href={'mailto:' + profile.email}>{profile.email}</a>
          </section>
        </div>
      </main>
    </>
  )
}
