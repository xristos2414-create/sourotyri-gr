import { createFileRoute, Link } from '@tanstack/react-router'
import { drinksMenu, foodMenu, type Lang, type MenuSection } from '../data/content'
import { MENU_ITEMS, MENU_SECTIONS, type MenuLang } from '../data/menuTranslations'
import greekCaps from '../lib/greekCaps'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { LanguageSwitcher, LogoLink } from '../components/souro/Brand'
import { SiteFooter } from '../components/souro/SiteFooter'
import { TileBand } from '../components/souro/TileBand'
import { CallBar } from '../components/souro/PageShell'
import { MapIcon } from '../components/souro/icons'
import { jsonLd, menuSchema, siteOrigin } from '../lib/schema'


export const Route = createFileRoute('/menu')({
  head: () => ({
    ...pageHead('/menu'),
    scripts: [
        jsonLd(menuSchema(siteOrigin())),
      ],
  }),
  component: MenuPage,
})

function slug(title: string) {
  return title
}

function sectionLabel(lang: Lang, title: string) {
  if (lang === 'el') return greekCaps(title)
  return (MENU_SECTIONS[lang as MenuLang]?.[title] ?? title).toUpperCase()
}

function MenuBlock({ section }: { section: MenuSection }) {
  const { lang } = useLang()

  return (
    <section className="mb-12" id={slug(section.title)}>
      <h2 className="souro-display mb-4 break-words border-b-2 border-[var(--orange)] pb-1 text-2xl font-normal uppercase leading-tight tracking-wide text-[var(--orange)] sm:text-3xl">
        {sectionLabel(lang, section.title)}
      </h2>
      <ul className="space-y-3">
        {section.items.map((item) => {
          const translated =
            lang === 'el' ? null : MENU_ITEMS[lang as MenuLang]?.[item.n]
          const name = (typeof translated === 'string' ? translated : translated?.n) || item.n
          const desc = (typeof translated === 'object' ? translated?.d : null) || item.d
          const [firstWord, ...restWords] = name.trim().split(/\s+/)
          const rest = restWords.join(' ')

          return (
            <li key={`${section.title}-${item.n}`}>
              <div className="flex items-baseline gap-2">
                <span className="min-w-0 break-words text-[21px] font-medium leading-snug">
                  {desc ? (
                    <span className="text-[var(--yellow)]">{name}</span>
                  ) : (
                    <>
                      <span className="text-[var(--yellow)]">{firstWord}</span>
                      {rest ? <span className="text-[var(--cream)]"> {rest}</span> : null}
                    </>
                  )}
                </span>
                <span className="min-w-4 flex-1 border-b border-dotted border-[var(--cream)]/30" />
                <span className="w-20 shrink-0 whitespace-nowrap text-right text-[20px] font-medium tabular-nums text-[var(--yellow)]">
                  {item.p} €
                </span>
              </div>
              {desc ? (
                <p className="mt-0.5 text-base font-light text-[var(--cream)]/70">{desc}</p>
              ) : null}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function MenuPage() {
  const { t, lang } = useLang()
  const sections = [...foodMenu, ...drinksMenu]

  return (
    <div className="souro min-h-screen">
      <TileBand />
      <header className="mx-auto max-w-5xl px-6 pb-8 pt-8 text-center">
        <LogoLink />
        <LanguageSwitcher className="mt-3" />
        <h1 className="souro-display mx-auto mt-3 max-w-[16ch] text-[26px] font-normal uppercase leading-tight tracking-wide text-[var(--yellow)] [text-wrap:balance] sm:max-w-none sm:text-[32px] md:text-5xl">
          {t.menuTitle}
        </h1>
        <Link
          to="/location"
          className="souro-display mt-4 inline-flex max-w-[92vw] items-center justify-center gap-2 text-center text-[12px] uppercase leading-relaxed tracking-[0.16em] text-[var(--cream)]/70 transition hover:text-[var(--yellow)] sm:text-sm sm:tracking-[0.25em]"
        >
          {t.findOnMap}
          <MapIcon className="h-4 w-4 shrink-0" />
        </Link>
        <nav aria-label="Κατηγορίες μενού" className="mx-auto mt-5 max-w-full overflow-x-auto">
          <ul className="flex w-max gap-2 px-1">
            {sections.map((section) => (
              <li key={section.title}>
                <a
                  href={`#${slug(section.title)}`}
                  className="souro-display block whitespace-nowrap rounded-full border border-[var(--cream)]/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-[var(--cream)]/75 transition hover:border-[var(--yellow)] hover:text-[var(--yellow)]"
                >
                  {sectionLabel(lang, section.title)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto grid max-w-5xl gap-x-14 px-6 pb-16 md:grid-cols-2">
        <div>
          {foodMenu.map((section) => (
            <MenuBlock key={section.title} section={section} />
          ))}
        </div>
        <div>
          <h2 className="souro-display mb-8 text-[30px] font-normal uppercase leading-tight text-[var(--yellow)] md:text-4xl">
            {t.drinksHeading}
          </h2>
          {drinksMenu.map((section) => (
            <MenuBlock key={section.title} section={section} />
          ))}
        </div>
      </main>

      <SiteFooter />
      <TileBand />
      <CallBar />
    </div>
  )
}
