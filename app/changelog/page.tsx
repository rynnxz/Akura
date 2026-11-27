import type { Metadata } from 'next'
import { ReleaseNotesView } from '@/components/akura/release-notes-view'
import { BRAND_NAME, APP_VERSION } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: `Catatan Rilis v${APP_VERSION}`,
  description: `Riwayat pembaruan ${BRAND_NAME} v${APP_VERSION} untuk pemilik warung, warkop, dan UMKM Indonesia.`,
  path: '/rilis',
  noIndex: true,
})

export default function ChangelogPage() {
  return <ReleaseNotesView />
}
