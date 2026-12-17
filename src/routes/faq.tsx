import { createFileRoute, Link } from '@tanstack/react-router'
import { faqContent } from '../data/content'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { PageShell } from '../components/souro/PageShell'
import { breadcrumbSchema, faqSchema, jsonLd, siteOrigin } from '../lib/schema'


export const Route = createFileRoute('/faq')({
  head: () => ({
    ...pageHead('/faq'),
    scripts: [
        jsonLd(faqSchema(faqContent.el.items)),
        jsonLd(breadcrumbSchema(siteOrigin(), [
          { name: 'Αρχική', path: '/' },
          { name: 'Συχνές ερωτήσεις', path: '/faq' },
        ])),
      ],
  }),
  component: FaqPage,
})

function FaqPage() {
  const { lang, t } = useLang()
  const faq = faqContent[lang]

  return (
    <PageShell title={faq.title} lede={faq.lede}>
      <article className="space-y-7 text-center">
        {faq.items.map((item) => (
          <section key={item.q}>
            <h2 className="souro-display text-[15px] uppercase leading-snug tracking-[0.1em] text-[var(--yellow)] sm:text-base">
              {item.q}
            </h2>
            <p className="mt-2 text-[16px] leading-[1.75] text-[var(--cream)]/85 sm:text-[17px]">
              {item.a}
            </p>
          </section>
        ))}
      </article>
      <p className="mt-10 text-center">
        <Link
          to="/contact"
          className="souro-display inline-flex max-w-[92vw] items-center justify-center rounded-full border border-[var(--yellow)] px-6 py-3 text-center text-[12px] uppercase tracking-[0.2em] text-[var(--yellow)] transition hover:bg-[var(--yellow)] hover:text-[var(--ink)] sm:text-sm"
        >
          {t.contactNav}
        </Link>
      </p>
    </PageShell>
  )
}
