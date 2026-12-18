import { createFileRoute, Link } from '@tanstack/react-router'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { PageShell } from '../components/souro/PageShell'
import { CopySection } from '../components/souro/CopySection'
import { ClockIcon, MapPinIcon, NavigationIcon, PhoneIcon, UtensilsIcon } from '../components/souro/icons'
import { breadcrumbSchema, jsonLd, siteOrigin } from '../lib/schema'

const DIRECTIONS_HREF =
  'https://www.google.com/maps/dir/?api=1&destination=%CE%9B%CE%B5%CF%89%CF%86%CF%8C%CF%81%CE%BF%CF%82%20%CE%9A%CE%BD%CF%89%CF%83%CE%BF%CF%8D%20180%2C%20%CE%97%CF%81%CE%AC%CE%BA%CE%BB%CE%B5%CE%B9%CE%BF%2071409'

export const Route = createFileRoute('/location')({
  head: () => ({
    ...pageHead('/location'),
    scripts: [
        jsonLd(breadcrumbSchema(siteOrigin(), [
          { name: 'Αρχική', path: '/' },
          { name: 'Βρείτε μας', path: '/location' },
        ])),
      ],
  }),
  component: LocationPage,
})

function LocationPage() {
  const { t, lang } = useLang()

  return (
    <PageShell title={t.locationTitle} lede={t.locationIntro}>
      <div className="overflow-hidden rounded-2xl border border-[var(--yellow)]/30 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
        <iframe
          title={t.mapTitle}
          src={`https://www.google.com/maps?q=%CE%9B%CE%B5%CF%89%CF%86%CF%8C%CF%81%CE%BF%CF%82%20%CE%9A%CE%BD%CF%89%CF%83%CE%BF%CF%8D%20180%2C%20%CE%97%CF%81%CE%AC%CE%BA%CE%BB%CE%B5%CE%B9%CE%BF%2071409&output=embed&hl=${lang}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[300px] w-full border-0 md:h-[420px]"
        />
      </div>

      <div className="mt-6 flex flex-col items-center gap-2 text-center text-[14px] leading-relaxed text-[var(--cream)]/90 md:text-[15px]">
        <span className="flex max-w-full items-start justify-center gap-2">
          <MapPinIcon className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
          <span className="[text-wrap:balance]">{t.addressLine}</span>
        </span>
        <a
          href="tel:2814010900"
          className="flex max-w-full items-start justify-center gap-2 transition hover:text-[var(--yellow)]"
        >
          <PhoneIcon className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
          <span>2814 010900</span>
        </a>
        <span className="flex max-w-full items-start justify-center gap-2">
          <ClockIcon className="mt-[3px] h-4 w-4 shrink-0 text-[var(--yellow)]" />
          <span className="[text-wrap:balance]">{t.hours}</span>
        </span>
      </div>

      <div className="mt-7 text-center">
        <a
          href={DIRECTIONS_HREF}
          target="_blank"
          rel="noreferrer"
          className="souro-display inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[var(--yellow)] bg-[var(--yellow)] px-5 py-3 text-center text-sm uppercase leading-relaxed tracking-[0.12em] text-[var(--ink)] transition hover:bg-transparent hover:text-[var(--yellow)] sm:px-7 sm:text-base sm:tracking-[0.16em]"
        >
          <NavigationIcon className="h-4 w-4 shrink-0" />
          {t.directions}
        </a>
      </div>

      <p className="mx-auto mt-8 max-w-xl text-center text-[14px] leading-[1.75] text-[var(--cream)]/70 sm:text-[15px]">
        {t.locationNote}
      </p>

      <CopySection
        className="mt-10"
        title={t.locationExtraTitle}
        paragraphs={[t.locationExtraP1, t.locationExtraP2]}
      />

      <p className="mt-6 text-center">
        <Link
          to="/menu"
          className="souro-display inline-flex max-w-[92vw] items-center justify-center gap-2 text-center text-[12px] uppercase leading-relaxed tracking-[0.16em] text-[var(--cream)]/70 transition hover:text-[var(--yellow)] sm:text-sm sm:tracking-[0.25em]"
        >
          {t.viewMenu}
          <UtensilsIcon className="h-4 w-4 shrink-0" />
        </Link>
      </p>
    </PageShell>
  )
}
