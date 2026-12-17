import { drinksMenu, foodMenu } from '../data/content'
import { canonicalUrl } from './canonical-url'

export const SITE_NAME = 'ΣΟΥΡΟ…ΤΥΡΙ'
export const PHONE_E164 = '+302814010900'
const ADDRESS_LINE = 'Λεωφόρος Κνωσού 180, Ηράκλειο 71306'
const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`
const SOCIAL = ['https://www.instagram.com/souroturi/', 'https://www.facebook.com/Sourotyri/']

export function restaurantSchema(siteUrl: string, logoUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': `${siteUrl}/#restaurant`,
    name: SITE_NAME,
    alternateName: 'Sourotyri',
    description:
      'Εναλλακτικό μεζεδοπωλείο στο Ηράκλειο Κρήτης: χειροποίητοι μεζέδες, κρασί και καλή παρέα.',
    url: `${siteUrl}/`,
    logo: logoUrl,
    image: [logoUrl],
    telephone: PHONE_E164,
    priceRange: '€€',
    currenciesAccepted: 'EUR',
    servesCuisine: ['Ελληνική', 'Κρητική', 'Μεζέδες'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Λεωφόρος Κνωσού 180',
      addressLocality: 'Ηράκλειο',
      addressRegion: 'Κρήτη',
      postalCode: '71306',
      addressCountry: 'GR',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '13:30',
        closes: '23:30',
      },
    ],
    menu: `${siteUrl}/menu`,
    hasMap: MAP_URL,
    sameAs: SOCIAL,
  }
}

export function menuSchema(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    '@id': `${siteUrl}/menu#menu`,
    name: 'Μενού · Τιμοκατάλογος',
    url: `${siteUrl}/menu`,
    inLanguage: 'el',
    hasMenuSection: [...foodMenu, ...drinksMenu].map((section) => ({
      '@type': 'MenuSection',
      name: section.title,
      hasMenuItem: section.items.map((item) => ({
        '@type': 'MenuItem',
        name: item.n,
        ...(item.d ? { description: item.d } : {}),
        offers: { '@type': 'Offer', price: item.p, priceCurrency: 'EUR' },
      })),
    })),
  }
}

export function breadcrumbSchema(
  siteUrl: string,
  trail: { name: string; path: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  }
}

export function faqSchema(items: ReadonlyArray<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function siteOrigin() {
  const canonical = canonicalUrl('/')
  return canonical ? canonical.replace(/\/$/, '') : ''
}

export function jsonLd(schema: unknown) {
  return { type: 'application/ld+json', children: JSON.stringify(schema) }
}

/** Ο οργανισμός και το site, ώστε το Google να συνδέει σελίδες, λογότυπο και κοινωνικά δίκτυα. */
export function organizationSchema() {
  const origin = siteOrigin() || 'https://www.sourotyri.gr'
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${origin}/#organization`,
    name: SITE_NAME,
    alternateName: 'Sourotyri',
    url: `${origin}/`,
    logo: `${origin}/images/logo.webp`,
    telephone: PHONE_E164,
    sameAs: SOCIAL,
  }
}
