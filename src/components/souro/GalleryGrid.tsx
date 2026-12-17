import { useEffect, useState } from 'react'
import { useLang } from '../../lib/i18n'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './icons'

/** Μικρή έκδοση κάθε φωτογραφίας για το πλέγμα, ώστε η σελίδα να φορτώνει γρήγορα. */
function thumbSrc(photo: string) {
  return photo.replace('/images/gallery/', '/images/gallery/thumbs/').replace(/\.jpg$/, '.webp')
}

export function GalleryGrid({ photos }: { photos: string[] }) {
  const { t } = useLang()
  const [openIndex, setOpenIndex] = useState(-1)
  const isOpen = openIndex >= 0 && openIndex < photos.length

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(-1)
      if (event.key === 'ArrowRight') setOpenIndex((index) => (index + 1) % photos.length)
      if (event.key === 'ArrowLeft')
        setOpenIndex((index) => (index - 1 + photos.length) % photos.length)
    }

    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, photos.length])

  if (!photos.length) return null

  return (
    <section>
      <div className="mx-auto w-full max-w-5xl">
        <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-4">
          {photos.map((photo, index) => (
            <button
              key={photo}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={t.galleryTitle}
              className="group relative block overflow-hidden rounded-sm border border-[var(--cream)]/10 bg-[var(--ink)]"
            >
              <img
                src={thumbSrc(photo)}
                alt={`${t.galleryTitle} — ${index + 1}`}
                loading="lazy"
                decoding="async"
                width={480}
                height={600}
                className="souro-photo block w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                style={{ aspectRatio: '4 / 5' }}
              />
            </button>
          ))}
        </div>
      </div>

      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-[var(--ink)]/95 p-4"
        >
          <button
            type="button"
            onClick={() => setOpenIndex(-1)}
            aria-label={t.galleryClose}
            className="absolute right-4 top-4 rounded-full border border-[var(--cream)]/30 p-2 text-[var(--cream)] transition hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
          <div className="relative h-[72vh] w-full max-w-3xl">
            <img
              src={photos[openIndex]}
              alt=""
              className="souro-photo block h-full w-full object-contain"
            />
          </div>
          {photos.length > 1 ? (
            <>
              <button
                type="button"
                onClick={() =>
                  setOpenIndex((index) => (index - 1 + photos.length) % photos.length)
                }
                aria-label={t.galleryPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-[var(--cream)]/30 p-2 text-[var(--cream)] transition hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
              >
                <ChevronLeftIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setOpenIndex((index) => (index + 1) % photos.length)}
                aria-label={t.galleryNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-[var(--cream)]/30 p-2 text-[var(--cream)] transition hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
              >
                <ChevronRightIcon className="h-5 w-5" />
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
