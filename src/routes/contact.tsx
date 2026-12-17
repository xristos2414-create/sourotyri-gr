import { createFileRoute, Link } from '@tanstack/react-router'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { PageShell } from '../components/souro/PageShell'
import { CopySection } from '../components/souro/CopySection'
import { ClockIcon, MapPinIcon, PhoneIcon } from '../components/souro/icons'
import { breadcrumbSchema, jsonLd, siteOrigin } from '../lib/schema'

const MAPS_HREF =
  'https://www.google.com/maps/search/?api=1&query=%CE%9B%CE%B5%CF%89%CF%86%CF%8C%CF%81%CE%BF%CF%82%20%CE%9A%CE%BD%CF%89%CF%83%CE%BF%CF%8D%20180%2C%20%CE%97%CF%81%CE%AC%CE%BA%CE%BB%CE%B5%CE%B9%CE%BF%2071306'

export const Route = createFileRoute('/contact')({
  head: () => ({
    ...pageHead('/contact'),
    scripts: [
        jsonLd(breadcrumbSchema(siteOrigin(), [
          { name: 'Αρχική', path: '/' },
          { name: 'Επικοινωνία', path: '/contact' },
        ])),
      ],
  }),
  component: ContactPage,
})

function ContactPage() {
  const { page, t } = useLang()
  const contact = page.contact

  return (
    <PageShell title={contact.title} lede={contact.lede}>
      <ul className="divide-y divide-[var(--cream)]/12 border-y border-[var(--cream)]/12">
        <li className="flex flex-col items-center gap-2 py-6 text-center">
          <PhoneIcon className="h-5 w-5 shrink-0 text-[var(--yellow)]" />
          <div className="min-w-0 flex-1 text-center">
            <p className="souro-display text-[11px] uppercase tracking-[0.28em] text-[var(--cream)]/55">
              {contact.phoneLabel}
            </p>
            <a
              href="tel:+302814010900"
              className="mt-1 block text-[16px] text-[var(--cream)] transition hover:text-[var(--yellow)] sm:text-lg"
            >
              2814 010900
            </a>
          </div>
          <a
            href="tel:+302814010900"
            className="souro-display inline-flex w-fit items-center justify-center text-[10px] uppercase tracking-[0.16em] text-[var(--cream)]/55 underline decoration-[var(--yellow)]/40 underline-offset-4 transition hover:text-[var(--yellow)]"
          >
            {contact.callCta}
          </a>
        </li>
        <li className="flex flex-col items-center gap-2 py-6 text-center">
          <MapPinIcon className="h-5 w-5 shrink-0 text-[var(--yellow)]" />
          <div className="min-w-0 flex-1 text-center">
            <p className="souro-display text-[11px] uppercase tracking-[0.28em] text-[var(--cream)]/55">
              {contact.addressLabel}
            </p>
            <a
              href={MAPS_HREF}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block text-[16px] text-[var(--cream)] transition hover:text-[var(--yellow)] sm:text-lg"
            >
              {t.addressLine}
            </a>
          </div>
          <a
            href={MAPS_HREF}
            target="_blank"
            rel="noreferrer"
            className="souro-display inline-flex w-fit items-center justify-center text-[10px] uppercase tracking-[0.16em] text-[var(--cream)]/55 underline decoration-[var(--yellow)]/40 underline-offset-4 transition hover:text-[var(--yellow)]"
          >
            {contact.directionsCta}
          </a>
        </li>
        <li className="flex flex-col items-center gap-2 py-6 text-center">
          <ClockIcon className="h-5 w-5 shrink-0 text-[var(--yellow)]" />
          <div className="min-w-0 flex-1 text-center">
            <p className="souro-display text-[11px] uppercase tracking-[0.28em] text-[var(--cream)]/55">
              {contact.hoursLabel}
            </p>
            <p className="mt-1 text-[17px] text-[var(--cream)] sm:text-[19px]">{t.hours}</p>
          </div>
        </li>
      </ul>

      <p className="mt-8 text-center text-sm leading-relaxed text-[var(--cream)]/70">
        {contact.reserveNote}
      </p>

      <p className="mx-auto mt-8 max-w-xl text-center text-[14px] leading-[1.75] text-[var(--cream)]/70 sm:text-[15px]">
        {t.contactNote}
      </p>

      <CopySection
        className="mt-10"
        title={t.contactExtraTitle}
        paragraphs={[t.contactExtraP1, t.contactExtraP2]}
      />

      <p className="mt-8 text-center">
        <Link
          to="/location"
          className="souro-display inline-flex items-center justify-center gap-2 text-[12px] uppercase tracking-[0.18em] text-[var(--cream)]/70 transition hover:text-[var(--yellow)] sm:text-sm"
        >
          {t.findOnMap}
          <MapPinIcon className="h-4 w-4 shrink-0" />
        </Link>
      </p>
    </PageShell>
  )
}
