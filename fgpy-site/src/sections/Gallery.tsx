import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { gallery } from '../content/gallery'
import { startSmoothScroll, stopSmoothScroll } from '../lib/smooth'

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null)
  const isOpen = open !== null
  const dialogRef = useRef<HTMLDialogElement>(null)

  const close = useCallback(() => setOpen(null), [])

  const move = useCallback((step: number) => {
    setOpen((i) => (i === null ? i : (i + step + gallery.length) % gallery.length))
  }, [])

  // <dialog> modal: traps focus, inertiza el fondo y devuelve el foco al cerrar.
  // Lenis se frena aparte porque escucha el wheel a nivel de ventana.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !isOpen) return
    if (!dialog.open) dialog.showModal()
    stopSmoothScroll()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
      startSmoothScroll()
      if (dialog.open) dialog.close()
    }
  }, [isOpen])

  const photo = open === null ? null : gallery[open]

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') move(1)
    else if (e.key === 'ArrowLeft') move(-1)
  }

  return (
    <section id="galeria" data-chapter="Galería" aria-labelledby="galeria-t" className="scroll-mt-24 px-6 py-28 md:px-12 md:py-40">
      <header className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
        <div>
          <p className="label mb-4 text-brand-soft">Galería</p>
          <h2
            id="galeria-t"
            data-anim="lines"
            className="max-w-3xl text-[clamp(2.5rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.01em]"
          >
            Así se ve
            <br />
            el trabajo.
          </h2>
        </div>
        <span className="label text-ink-muted">
          {gallery.length} fotos · Itapúa
        </span>
      </header>

      {/* Columnas: cada foto conserva su proporción original; el orden alterna vertical y horizontal. */}
      <div className="columns-1 gap-3 sm:columns-2 lg:columns-3">
        {gallery.map((p, i) => (
          <figure key={p.src} data-anim="media" className="mb-3 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Ampliar: ${p.caption}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden"
            >
              <img
                src={p.src}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                className="w-full object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
              />
              <span
                aria-hidden
                className="label pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-surface/85 via-surface/40 to-transparent px-3 pt-12 pb-3 text-left text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {p.caption}
              </span>
            </button>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={photo ? `Foto: ${photo.caption}` : 'Galería'}
        onCancel={(e) => {
          e.preventDefault()
          close()
        }}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === e.currentTarget) close()
        }}
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none border-0 bg-surface/95 p-0 text-ink backdrop:bg-surface/80 backdrop:backdrop-blur-sm open:flex open:flex-col"
      >
        {photo && (
          <>
            <div className="flex items-center justify-between px-5 py-4 md:px-10">
              <span className="font-mono text-xs tabular-nums text-ink-muted">
                {String((open ?? 0) + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
              </span>
              <button type="button" onClick={close} className="label p-2 text-ink transition-colors hover:text-brand-soft">
                Cerrar ✕
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 pb-4 md:px-20">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Foto anterior"
                className="absolute left-2 z-10 p-3 text-2xl text-ink/70 transition-colors hover:text-brand-soft md:left-6"
              >
                ←
              </button>

              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                className="max-h-full max-w-full object-contain"
              />

              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Foto siguiente"
                className="absolute right-2 z-10 p-3 text-2xl text-ink/70 transition-colors hover:text-brand-soft md:right-6"
              >
                →
              </button>
            </div>

            <p className="px-5 pb-6 text-center label text-ink-muted md:px-10">
              {photo.caption} · Usá ← → para navegar
            </p>
          </>
        )}
      </dialog>
    </section>
  )
}
