import type { Metadata } from 'next'
import { ReleaseNotesView } from '@/components/akura/release-notes-view'
import { brandConfig } from '@/config/brand'

export const metadata: Metadata = {
  title: `Catatan Rilis v${brandConfig.download.version}`,
  description: `Riwayat pembaruan dan catatan rilis ${brandConfig.productName} v${brandConfig.download.version} dalam bahasa pengguna untuk pemilik UMKM, warkop, kedai kopi, dan toko grosir.`,
  alternates: {
    canonical: '/rilis',
  },
}

export default function RilisPage() {
  return <ReleaseNotesView />
}
