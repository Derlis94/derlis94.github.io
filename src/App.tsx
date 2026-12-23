import { MapPin } from 'lucide-react'

export default function App() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-5xl content-center gap-6 px-6 py-16">
      <span aria-hidden="true" className="grid size-16 place-items-center rounded-2xl bg-panel text-xl font-bold text-accent">
        DE
      </span>
      <div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-7xl">Derlis Escobar</h1>
        <p className="mt-3 text-2xl text-accent sm:text-4xl">Soporte TI y bases de datos</p>
      </div>
      <p className="flex items-center gap-2 text-muted">
        <MapPin aria-hidden="true" size={18} />
        Mariano Roque Alonso, Paraguay
      </p>
    </main>
  )
}
