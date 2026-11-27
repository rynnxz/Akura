import type { Metadata } from 'next'
import { LicensePageView } from '@/components/akura/license-page-view'
import { brandConfig } from '@/config/brand'

export const metadata: Metadata = {
  title: 'Lisensi Sekali Bayar (Versi Beku Offline)',
  description: `Beli putus ${brandConfig.productName} untuk 1 perangkat PC/laptop lama atau Android tanpa internet. Aktivasi 100% offline dengan Device Code, tanpa langganan bulanan, garansi 14 hari.`,
  alternates: {
    canonical: '/lisensi',
  },
}

export default function LisensiPage() {
  return <LicensePageView />
}
