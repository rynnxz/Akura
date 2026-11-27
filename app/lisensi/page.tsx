import type { Metadata } from 'next'
import { LicensePageView } from '@/components/akura/license-page-view'
import { JsonLd } from '@/components/seo/json-ld'
import { pricingConfig, formatIDR } from '@/content/pricing'
import { licenseFaqItems } from '@/content/faq'
import { BRAND_NAME } from '@/lib/site-config'
import {
  buildPageMetadata,
  buildFaqPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo'

const licensePrice = pricingConfig.tiers.license.earlyBird.enabled
  ? pricingConfig.tiers.license.earlyBird.priceIDR
  : pricingConfig.tiers.license.regularPriceIDR

export const metadata: Metadata = buildPageMetadata({
  title: 'Lisensi Sekali Bayar (Versi Beku Offline)',
  description: `Beli putus ${BRAND_NAME} ${formatIDR(licensePrice)} untuk 1 perangkat tanpa langganan bulanan. Aktivasi 100% offline dengan Device Code, garansi 14 hari. Daftar early-bird.`,
  path: '/lisensi',
  keywords: [
    'aplikasi kasir lisensi sekali bayar',
    'aplikasi kasir beli putus tanpa langganan',
    'kasir offline untuk PC dan Android',
  ],
})

const licenseFaqSchema = buildFaqPageSchema(
  licenseFaqItems.map((item) => ({
    question: item.question.id,
    answer: item.answer.id,
  }))
)

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Beranda', path: '/' },
  { name: 'Lisensi Sekali Bayar', path: '/lisensi' },
])

export default function LisensiPage() {
  return (
    <>
      <JsonLd data={licenseFaqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <LicensePageView />
    </>
  )
}
