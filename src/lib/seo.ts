import siteMetadata from '../metadata.json'
import { canonicalUrl } from './canonical-url'

export const SITE_ORIGIN = 'https://www.sourotyri.gr'
export const SITE_NAME = 'Σουρωτύρι'
export const SITE_LOGO = `${SITE_ORIGIN}/images/logo.webp`

type PageEntry = {
  title: string
  description: string
  openGraph?: { images?: string[] }
}

const pages = siteMetadata as unknown as Record<string, PageEntry>

export function pageUrl(path: string) {
  return canonicalUrl(path) ?? `${SITE_ORIGIN}${path}`
}

/** Τίτλος, περιγραφή, canonical και κάρτες κοινωνικών δικτύων για κάθε σελίδα. */
export function pageHead(path: string) {
  const page = pages[path]
  const fallback = pages.default
  const url = pageUrl(path)
  const image = page.openGraph?.images?.[0] ?? fallback?.openGraph?.images?.[0] ?? SITE_LOGO

  return {
    meta: [
      { title: page.title },
      { name: 'description', content: page.description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { name: 'theme-color', content: '#0b0a08' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:locale', content: 'el_GR' },
      { property: 'og:title', content: page.title },
      { property: 'og:description', content: page.description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:alt', content: 'Σουρωτύρι – Μεζεδοπωλείο Ηράκλειο' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: page.title },
      { name: 'twitter:description', content: page.description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: 'Σουρωτύρι – Μεζεδοπωλείο Ηράκλειο' },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
