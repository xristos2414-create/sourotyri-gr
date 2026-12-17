import { Link } from '@tanstack/react-router'
import { useLang } from '../../lib/i18n'

const socials = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/souroturi/',
    path: (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/Sourotyri/',
    path: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  },
]

export function FooterNav() {
  const { t } = useLang()

  return (
    <nav
      aria-label={t.navLabel}
      className="souro-display mb-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-[11px] uppercase tracking-[0.2em] text-[var(--cream)]/70 sm:text-[12px] sm:tracking-[0.24em]"
    >
      <Link to="/gallery" className="transition hover:text-[var(--yellow)]">
        {t.galleryNav}
      </Link>
      <Link to="/about" className="transition hover:text-[var(--yellow)]">
        {t.aboutNav}
      </Link>
      <Link to="/faq" className="transition hover:text-[var(--yellow)]">
        {t.faqNav}
      </Link>
      <Link to="/contact" className="transition hover:text-[var(--yellow)]">
        {t.contactNav}
      </Link>
    </nav>
  )
}

export function SiteFooter() {
  const { t } = useLang()

  return (
    <footer className="mx-auto w-full max-w-3xl px-6 pb-6 pt-10 text-center">
      <FooterNav />
      <p className="souro-display text-[11px] uppercase tracking-[0.3em] text-[var(--cream)]/60">
        {t.followUs}
      </p>
      <div className="mt-4 flex items-center justify-center gap-4">
        {socials.map((social) => {
          const hint = social.name === 'Instagram' ? t.instagramHint : t.facebookHint
          return (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              aria-label={hint}
              title={hint}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--yellow)]/60 text-[var(--yellow)] transition hover:bg-[var(--yellow)] hover:text-[var(--ink)]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
                aria-hidden="true"
              >
                {social.path}
              </svg>
            </a>
          )
        })}
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-[var(--cream)]/50">{t.followNote}</p>
    </footer>
  )
}
