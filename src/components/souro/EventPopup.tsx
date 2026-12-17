import { useEffect, useState } from 'react'
import { useLang } from '../../lib/i18n'
import { CloseIcon } from './icons'

/** Αφίσα εκδήλωσης. Κρύβεται αυτόματα από τις 10 Δεκεμβρίου. */
const EVENT = {
  id: 'live-2026-12-09',
  image: '/images/events/live-2026-12-09.webp',
  width: 900,
  height: 1594,
  /** Πρώτη ημέρα εμφάνισης (ώρα Ελλάδας), μορφή YYYY-MM-DD. */
  from: '2026-12-07',
  /** Ημέρα από την οποία δεν εμφανίζεται ξανά (ώρα Ελλάδας). */
  until: '2026-12-10',
}

const STORAGE_KEY = `souro-event-popup-${EVENT.id}`

function athensToday() {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Europe/Athens',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date())
  } catch {
    return new Date().toISOString().slice(0, 10)
  }
}

function shouldShow() {
  const today = athensToday()
  if (today < EVENT.from || today >= EVENT.until) return false
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) !== '1'
  } catch {
    return true
  }
}

export function EventPopup() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(shouldShow())
  }, [])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismiss()
    }

    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [open])

  function dismiss() {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      /* Ο περιηγητής μπορεί να μπλοκάρει το sessionStorage. */
    }
    setOpen(false)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Εκδήλωση: 5 χρόνια Σουρωτύρι, Τετάρτη 9 Δεκεμβρίου, 21:00"
      data-testid="event-popup"
      data-state="ready"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[var(--ink)]/90 p-4 backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={dismiss}
        className="absolute inset-0 h-full w-full cursor-default"
        aria-label={t.galleryClose}
        tabIndex={-1}
      />
      <div className="relative z-10 flex max-h-full w-fit max-w-[min(92vw,420px)] flex-col items-center">
        <button
          type="button"
          onClick={dismiss}
          aria-label={t.galleryClose}
          data-testid="event-popup-close"
          className="absolute -right-1 -top-1 z-20 rounded-full border border-[var(--cream)]/40 bg-[var(--ink)]/80 p-2 text-[var(--cream)] shadow-lg transition hover:border-[var(--yellow)] hover:text-[var(--yellow)] sm:-right-3 sm:-top-3"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        <img
          src={EVENT.image}
          alt="5 χρόνια Σουρωτύρι. Ελάτε να το γιορτάσουμε παρέα, Τετάρτη 9 Δεκεμβρίου, 21:00. Μαρία Ζερβού, Μανώλης Σκανδαλάκης, Τάσος Αργυρίου."
          width={EVENT.width}
          height={EVENT.height}
          loading="eager"
          decoding="async"
          className="souro-photo block max-h-[82svh] w-auto max-w-full rounded-sm border border-[var(--yellow)]/30 object-contain shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]"
        />
        <p className="souro-display mt-3 text-center text-[10px] uppercase tracking-[0.2em] text-[var(--cream)]/70 sm:text-[11px]">
          ΣΟΥΡΟ…ΤΥΡΙ · ΛΕΩΦ. ΚΝΩΣΟΥ 180 · 2814 010900
        </p>
      </div>
    </div>
  )
}
