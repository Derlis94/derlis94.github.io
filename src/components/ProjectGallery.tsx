import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react'
import type { Project } from '../types/project'

export function ProjectGallery({ title, screenshots, preview }: Pick<Project, 'title' | 'screenshots' | 'preview'>) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [zoom, setZoom] = useState(false)
  const current = screenshots[index]
  const count = screenshots.length
  const action = count === 1 ? 'Ampliar' : `Ver ${count} capturas`
  const Zoom = zoom ? ZoomOut : ZoomIn

  function move(step: number) {
    setZoom(false)
    setIndex(previous => (previous + step + count) % count)
  }

  return (
    <div className="min-w-0">
      <button type="button" aria-haspopup="dialog" aria-label={`${action} de ${title}`}
        className="group relative block aspect-video w-full rounded-xl bg-page p-2"
        onClick={() => dialog.current?.showModal()}>
        <img className="size-full object-contain" src={preview} width={800} height={450}
          alt={screenshots[0].alt} loading="lazy" decoding="async" />
        <span className="absolute right-3 bottom-3 flex items-center gap-2 rounded-lg border border-line bg-panel px-3 py-2 text-sm font-semibold shadow-md group-hover:text-accent">
          <Maximize2 size={16} aria-hidden /> {action}
        </span>
      </button>

      <dialog ref={dialog} aria-label={`Capturas de ${title}`}
        className="m-auto w-[94vw] max-w-6xl rounded-2xl border border-line bg-panel p-3 text-ink backdrop:bg-black/75 sm:p-5"
        onClose={() => { setZoom(false); setIndex(0) }}
        onKeyDown={event => {
          if (count === 1 || zoom) return
          if (event.key === 'ArrowLeft') move(-1)
          if (event.key === 'ArrowRight') move(1)
        }}>
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-sm font-semibold sm:text-lg">{title}</p>
          <button className="icon-button shrink-0" aria-label="Cerrar galería" onClick={() => dialog.current?.close()}>
            <X aria-hidden />
          </button>
        </div>

        <div key={index} className="max-h-[58dvh] overflow-auto rounded-lg bg-page"
          tabIndex={zoom ? 0 : undefined} role="region" aria-label={current.caption}>
          <img src={current.src} alt={current.alt} loading="lazy"
            className={zoom ? 'mx-auto max-w-none' : 'mx-auto max-h-[58dvh] object-contain'} />
        </div>

        <div className="mt-3 flex items-center gap-2">
          <p className="mr-auto text-sm" aria-live="polite">
            {count > 1 && <span className="block text-accent">{index + 1} de {count}</span>}
            {current.caption}
          </p>
          <button className="icon-button shrink-0" aria-label={zoom ? 'Ajustar imagen' : 'Ver tamaño original'}
            onClick={() => setZoom(!zoom)}><Zoom aria-hidden /></button>
          {count > 1 && <>
            <button className="icon-button shrink-0" aria-label="Captura anterior" onClick={() => move(-1)}><ChevronLeft aria-hidden /></button>
            <button className="icon-button shrink-0" aria-label="Captura siguiente" onClick={() => move(1)}><ChevronRight aria-hidden /></button>
          </>}
        </div>
      </dialog>
    </div>
  )
}
