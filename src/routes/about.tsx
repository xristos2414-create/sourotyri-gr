import { createFileRoute, Link } from '@tanstack/react-router'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { PageShell } from '../components/souro/PageShell'
import { breadcrumbSchema, jsonLd, siteOrigin } from '../lib/schema'


export const Route = createFileRoute('/about')({
  head: () => ({
    ...pageHead('/about'),
    scripts: [
        jsonLd(breadcrumbSchema(siteOrigin(), [
          { name: 'Αρχική', path: '/' },
          { name: 'Σχετικά με εμάς', path: '/about' },
        ])),
      ],
  }),
  component: AboutPage,
})

function AboutPage() {
  const { page, t } = useLang()
  const about = page.about

  return (
    <PageShell title={about.title} lede={about.lede}>
      <article className="space-y-5 text-center text-[16px] leading-[1.75] text-[var(--cream)]/85 sm:text-[17px]">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </article>
      <p className="mt-10 text-center">
        <Link
          to="/menu"
          className="souro-display inline-flex max-w-[92vw] items-center justify-center rounded-full border border-[var(--yellow)] px-6 py-3 text-center text-[12px] uppercase tracking-[0.2em] text-[var(--yellow)] transition hover:bg-[var(--yellow)] hover:text-[var(--ink)] sm:text-sm"
        >
          {t.menuCta}
        </Link>
      </p>
    </PageShell>
  )
}
