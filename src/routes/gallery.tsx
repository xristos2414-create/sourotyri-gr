import { createFileRoute } from '@tanstack/react-router'
import { galleryImages } from '../data/content'
import { pageHead } from '../lib/seo'
import { useLang } from '../lib/i18n'
import { PageShell } from '../components/souro/PageShell'
import { GalleryGrid } from '../components/souro/GalleryGrid'
import { CopySection } from '../components/souro/CopySection'
import { breadcrumbSchema, jsonLd, siteOrigin } from '../lib/schema'


export const Route = createFileRoute('/gallery')({
  head: () => ({
    ...pageHead('/gallery'),
    scripts: [
        jsonLd(breadcrumbSchema(siteOrigin(), [
          { name: 'Αρχική', path: '/' },
          { name: 'Φωτογραφίες', path: '/gallery' },
        ])),
      ],
  }),
  component: GalleryPage,
})

function GalleryPage() {
  const { t } = useLang()

  return (
    <PageShell title={t.galleryTitle} lede={t.galleryLede} wide>
      <GalleryGrid photos={galleryImages} />
      <p className="mx-auto mt-10 max-w-xl text-center text-[14px] leading-[1.75] text-[var(--cream)]/70 sm:text-[15px]">
        {t.galleryNote}
      </p>

      <CopySection
        className="mt-10"
        title={t.galleryExtraTitle}
        paragraphs={[t.galleryExtraP1, t.galleryExtraP2]}
      />
    </PageShell>
  )
}
