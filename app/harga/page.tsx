import type { Metadata } from 'next'
import { PricingPageView } from '@/components/akura/pricing-page-view'
import { brandConfig } from '@/config/brand'

export const metadata: Metadata = {
  title: 'Harga Paket Free, Pro & Lisensi Sekali Bayar',
  description: `Perbandingan lengkap paket ${brandConfig.productName}: Free Rp0 selamanya, Pro prabayar 30 hari Rp49.000, 180 hari Rp249.000, atau 365 hari Rp450.000, Lisensi Sekali Bayar Early-Bird Rp449.000, dan Token AI.`,
  alternates: {
    canonical: '/harga',
  },
}

export default function HargaPage() {
  return <PricingPageView />
}
