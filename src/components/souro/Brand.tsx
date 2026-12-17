import { Link } from '@tanstack/react-router'
import { useLang } from '../../lib/i18n'
import { languages } from '../../data/content'

export const LOGO_SRC = '/images/logo.webp'

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang()

  return (
    <div
      role="group"
      aria-label="Γλώσσα / Language"
      className={`flex items-center justify-center gap-1 ${className}`}
    >
      {languages.map((item, index) => (
        <span key={item.code} className="flex items-center gap-1">
          {index > 0 ? (
            <span aria-hidden="true" className="text-[10px] text-[var(--cream)]/25">
              ·
            </span>
          ) : null}
          <button
            type="button"
            onClick={() => setLang(item.code)}
            aria-pressed={lang === item.code}
            className={`px-1 py-0.5 text-[11px] uppercase tracking-[0.22em] transition ${
              lang === item.code
                ? 'text-[var(--yellow)]'
                : 'text-[var(--cream)]/55 hover:text-[var(--cream)]'
            }`}
          >
            {item.label}
          </button>
        </span>
      ))}
    </div>
  )
}

export function LogoLink() {
  const { t } = useLang()

  return (
    <Link
      to="/"
      aria-label={t.backHome}
      title={t.backHome}
      className="inline-flex items-center gap-3 text-[var(--cream)]/80 transition hover:text-[var(--yellow)]"
    >
      <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-[var(--yellow)]/50">
        <img
          src={LOGO_SRC}
          alt={t.logoAlt}
          className="h-full w-full object-cover"
          width={44}
          height={44}
        />
      </span>
      <span className="souro-display text-sm uppercase tracking-[0.3em]">ΣΟΥΡΟ…ΤΥΡΙ</span>
    </Link>
  )
}
