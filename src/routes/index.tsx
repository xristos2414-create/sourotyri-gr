import { useEffect, useRef, useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { LanguageSwitcher } from '../components/souro/Brand'
import { TileBand } from '../components/souro/TileBand'
import { CallBar } from '../components/souro/PageShell'
import { CopySection } from '../components/souro/CopySection'
import { OpenStatus } from '../components/souro/OpenStatus'
import { EventPopup } from '../components/souro/EventPopup'
import { ClockIcon, MapPinIcon } from '../components/souro/icons'
import { jsonLd, restaurantSchema, siteOrigin } from '../lib/schema'

const HERO_IMAGES = [
  { src: '/images/hero-1.webp', width: 1524, height: 704 },
  { src: '/images/hero-2.webp', width: 1200, height: 1799 },
]
const HERO_INTERVAL = 7000

function HeroBackdrop() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visible) return
    const timer = window.setInterval(
      () => setIndex((current) => (current + 1) % HERO_IMAGES.length),
      HERO_INTERVAL,
    )
    return () => window.clearInterval(timer)
  }, [visible])

  useEffect(() => {
    const host = hostRef.current
    if (!host || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={hostRef} aria-hidden="true" className="absolute inset-0 overflow-hidden">
      {HERO_IMAGES.map((image, position) => (
        <div
          key={image.src}
          className={`absolute inset-0 transition-opacity ease-in-out [transition-duration:2400ms] ${
            index === position ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            loading={position === 0 ? 'eager' : 'lazy'}
            fetchPriority={position === 0 ? 'high' : 'low'}
            decoding="async"
            className={`${position === 0 ? 'souro-pan-a' : 'souro-pan-b'} h-full w-full object-cover`}
          />
        </div>
      ))}
    </div>
  )
}


export const Route = createFileRoute('/')({
  head: () => ({
    ...pageHead('/'),
    scripts: [
        jsonLd(restaurantSchema(siteOrigin(), `${siteOrigin()}/images/logo.webp`)),
      ],
  }),
  component: HomePage,
})

const NAV = [
  { to: '/gallery', key: 'galleryNav' },
  { to: '/about', key: 'aboutNav' },
  { to: '/faq', key: 'faqNav' },
  { to: '/contact', key: 'contactNav' },
] as const


function HomePage() {
  const { t } = useLang()

  return (
    <main className="souro w-full">
      <section className="relative h-[100svh] min-h-[540px] w-full overflow-hidden">
        <HeroBackdrop />
        <div aria-hidden="true" className="souro-scrim absolute inset-0" />
        <div aria-hidden="true" className="souro-grain pointer-events-none absolute inset-0" />

        <div className="relative z-10 flex h-full flex-col items-center overflow-y-auto px-6 pb-[82px] pt-5 md:pb-[94px]">
          <LanguageSwitcher />

          <div className="flex w-full flex-1 flex-col items-center justify-center py-5 sm:py-6">
            <h1 className="sr-only">
              ΣΟΥΡΟ…ΤΥΡΙ — Εναλλακτικό μεζεδοπωλείο στο Ηράκλειο Κρήτης, Λεωφόρος Κνωσού 180
            </h1>
            <div className="souro-in flex flex-col items-center">
              <div className="souro-float relative">
                <div
                  aria-hidden="true"
                  className="absolute -inset-8 rounded-full blur-2xl"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,213,46,0.22), rgba(234,107,63,0.1) 55%, transparent 72%)',
                  }}
                />
                <div className="relative aspect-square w-[min(78vw,520px,42svh)] overflow-hidden rounded-full shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)] ring-1 ring-white/20">
                  <img
                    src="/images/logo.webp"
                    alt={t.logoAlt}
                    width={512}
                    height={512}
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <p className="souro-display souro-in souro-in-late mt-6 flex max-w-[92vw] flex-wrap items-center justify-center gap-y-1 text-center text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[var(--tagline)] sm:text-[12.5px] sm:tracking-[0.2em] md:mt-8 md:text-[15px] md:tracking-[0.26em]">
                <span className="whitespace-nowrap">
                  ΜΕΖΕΔΕΣ
                  <span aria-hidden="true" className="px-[0.55em] text-[var(--orange)]">
                    ·
                  </span>
                </span>
                <span className="whitespace-nowrap">
                  ΠΟΤΟ
                  <span aria-hidden="true" className="px-[0.55em] text-[var(--orange)]">
                    ·
                  </span>
                </span>
                <span className="whitespace-nowrap">ΚΑΛΗ ΠΑΡΕΑ</span>
              </p>
              <span
                aria-hidden="true"
                className="souro-in souro-in-late mt-5 h-1.5 w-1.5 rounded-full bg-[var(--dot)]"
              />
            </div>
            <Link
              to="/menu"
              className="souro-display mt-8 max-w-full rounded-full border border-[var(--yellow)]/60 bg-[var(--yellow)]/15 px-5 py-3 text-center text-base uppercase tracking-[0.14em] text-[var(--yellow)] backdrop-blur-[2px] transition hover:bg-[var(--yellow)]/25 hover:border-[var(--yellow)] sm:px-8 sm:text-lg sm:tracking-[0.2em]"
            >
              {t.menuCta}
            </Link>
            <OpenStatus className="mt-6" />
          </div>

          <Link
            to="/location"
            className="souro-display mt-3 max-w-[92vw] text-center text-[11px] uppercase leading-relaxed tracking-[0.16em] text-[var(--cream)]/70 underline decoration-[var(--yellow)]/50 underline-offset-4 transition hover:text-[var(--yellow)] sm:text-[12px] sm:tracking-[0.24em] md:text-[13px] md:tracking-[0.28em]"
          >
            {t.findOnMap}
          </Link>

          <nav
            aria-label={t.navLabel}
            className="souro-display mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-[11px] uppercase tracking-[0.2em] text-[var(--cream)]/70 sm:text-[12px] sm:tracking-[0.24em]"
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="transition hover:text-[var(--yellow)]"
              >
                {t[item.key]}
              </Link>
            ))}
          </nav>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 overflow-hidden border-t border-black/20">
          <TileBand />
        </div>
      </section>

      <section className="border-t border-[var(--cream)]/10 px-6 py-14 sm:py-16">
        <CopySection
          title={t.homeAboutTitle}
          paragraphs={[t.homeAboutP1, t.homeAboutP2]}
        />
        <p className="mt-7 text-center">
          <Link
            to="/about"
            className="souro-display inline-flex items-center justify-center text-[11px] uppercase tracking-[0.2em] text-[var(--cream)]/70 underline decoration-[var(--yellow)]/50 underline-offset-4 transition hover:text-[var(--yellow)] sm:text-[12px]"
          >
            {t.aboutNav}
          </Link>
        </p>

        <address className="mx-auto mt-7 flex max-w-[92vw] flex-col items-center gap-1.5 text-center text-[14px] not-italic leading-relaxed text-[var(--cream)]/90 sm:text-[16px]">
          <span className="flex max-w-full items-start justify-center gap-2">
            <MapPinIcon className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
            <span className="[text-wrap:balance]">
              {t.addressLine} ·{' '}
              <a
                href="tel:+302814010900"
                className="underline decoration-[var(--yellow)]/50 underline-offset-2 transition hover:text-[var(--yellow)]"
              >
                2814 010900
              </a>
            </span>
          </span>
          <span className="flex max-w-full items-start justify-center gap-2">
            <ClockIcon className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
            <span className="[text-wrap:balance]">{t.hours}</span>
          </span>
        </address>
      </section>
      <CallBar />
      <EventPopup />
    </main>
  )
}
