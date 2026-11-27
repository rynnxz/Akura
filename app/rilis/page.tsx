import type { Metadata } from 'next'
import { ReleaseNotesView } from '@/components/akura/release-notes-view'
import { JsonLd } from '@/components/seo/json-ld'
import { BRAND_NAME, APP_VERSION } from '@/lib/site-config'
import { buildPageMetadata, buildBreadcrumbSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: `Catatan Rilis v${APP_VERSION}`,
  description: `Riwayat pembaruan ${BRAND_NAME} v${APP_VERSION}: perbaikan kasir offline, perlindungan data toko, dan status fitur terbaru untuk pemilik warung dan UMKM.`,
  path: '/rilis',
})

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Beranda', path: '/' },
  { name: 'Catatan Rilis', path: '/rilis' },
])

export default function RilisPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ReleaseNotesView />
    </>
  )
}
