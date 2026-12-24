import { GraduationCap } from 'lucide-react'

export function About() {
  return (
    <section id="sobre-mi" tabIndex={-1} className="strip">
      <h2>Sobre mí</h2>
      <div className="space-y-6">
        <div className="space-y-3">
          <h3 className="mt-0">Perfil técnico-administrativo</h3>
          <p>En mi trabajo administrativo combiné la facturación y el control de inventario
            con el soporte a quienes usaban el sistema. Esa experiencia me enseñó a entender
            las incidencias desde el punto de vista del usuario.</p>
          <p>Me interesa seguir trabajando en soporte TI, especialmente con aplicaciones
            empresariales y bases de datos.</p>
        </div>
        <div className="card">
          <h3 className="mt-0 flex items-center gap-3"><GraduationCap aria-hidden /> Formación</h3>
          <div className="mt-5 space-y-1">
            <h4 className="font-semibold">Ingeniería en Informática</h4>
            <p>Universidad de Gran Asunción · 2025 a la actualidad</p>
            <p>Segundo año concluido, promovido al tercer año.</p>
          </div>
          <div className="mt-5 space-y-1 border-t border-line pt-5">
            <h4 className="font-semibold">Iniciación al Desarrollo con IA</h4>
            <p>Curso de Big School · Marzo de 2026</p>
          </div>
        </div>
      </div>
    </section>
  )
}
