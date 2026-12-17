import { useRouterState } from '@tanstack/react-router'
import { LanguageSwitcher, LogoLink } from './Brand'
import { SiteFooter } from './SiteFooter'
import { TileBand } from './TileBand'
import { PhoneIcon, NavigationIcon } from './icons'
import { useLang } from '../../lib/i18n'

const CALL_HREF = 'tel:+302814010900'
const DIRECTIONS_HREF =
  'https://www.google.com/maps/dir/?api=1&destination=%CE%9B%CE%B5%CF%89%CF%86%CF%8C%CF%81%CE%BF%CF%82%20%CE%9A%CE%BD%CF%89%CF%83%CE%BF%CF%8D%20180%2C%20%CE%97%CF%81%CE%AC%CE%BA%CE%BB%CE%B5%CE%B9%CE%BF%2071306'

export function CallBar() {
  const { t } = useLang()
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  // Στην αρχική δεν χρειάζεται: τα στοιχεία φαίνονται ήδη ολόκληρα.
  if (pathname === '/') return null

  return (
    <>
      <div aria-hidden="true" className="souro h-12 md:hidden" />
      <div className="souro fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-[var(--cream)]/10 px-4 pb-[calc(6px+env(safe-area-inset-bottom))] pt-1.5 md:hidden">
        <a
          href={CALL_HREF}
          className="souro-display inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--yellow)]/60 bg-[var(--yellow)]/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-[var(--yellow)] backdrop-blur-[2px] transition hover:border-[var(--yellow)] hover:bg-[var(--yellow)]/25"
        >
          <PhoneIcon className="h-3 w-3 shrink-0" />
          {t.callNow}
        </a>
        <a
          href={DIRECTIONS_HREF}
          target="_blank"
          rel="noreferrer"
          className="souro-display inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--yellow)]/60 bg-[var(--yellow)]/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-[var(--yellow)] backdrop-blur-[2px] transition hover:border-[var(--yellow)] hover:bg-[var(--yellow)]/25"
        >
          <NavigationIcon className="h-3 w-3 shrink-0" />
          {t.callBarDirections}
        </a>
      </div>
    </>
  )
}

export function PageShell({
  title,
  lede,
  children,
  wide = false,
}: {
  title: string
  lede?: string
  children: React.ReactNode
  wide?: boolean
}) {
  return (
    <div className="souro min-h-screen">
      <TileBand />
      <header className="mx-auto max-w-3xl px-6 pb-8 pt-8 text-center">
        <LogoLink />
        <LanguageSwitcher className="mt-3" />
        <h1 className="souro-display mx-auto mt-3 max-w-[18ch] text-[28px] font-normal uppercase leading-tight tracking-wide text-[var(--yellow)] [text-wrap:balance] sm:max-w-none sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {lede ? (
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[var(--cream)]/80">
            {lede}
          </p>
        ) : null}
      </header>
      <main className={`mx-auto px-6 pb-16 ${wide ? 'max-w-5xl' : 'max-w-3xl'}`}>{children}</main>
      <SiteFooter />
      <TileBand />
      <CallBar />
    </div>
  )
}
