import type { Metadata } from 'next'
import { PricingPageView } from '@/components/akura/pricing-page-view'
import { JsonLd } from '@/components/seo/json-ld'
import { pricingConfig, formatIDR, getProPeriodSummary } from '@/content/pricing'
import { faqItems } from '@/content/faq'
import { BRAND_NAME } from '@/lib/site-config'
import {
  buildPageMetadata,
  buildSoftwareApplicationSchema,
  buildFaqPageSchema,
  buildBreadcrumbSchema,
} from '@/lib/seo'

const proYearly = getProPeriodSummary('yearly')
const licensePrice = pricingConfig.tiers.license.earlyBird.enabled
  ? pricingConfig.tiers.license.earlyBird.priceIDR
  : pricingConfig.tiers.license.regularPriceIDR

export const metadata: Metadata = buildPageMetadata({
  title: 'Harga Paket Free, Pro & Lisensi Sekali Bayar',
  description: `Bandingkan paket ${BRAND_NAME}: Free ${formatIDR(pricingConfig.tiers.free.priceIDR)} selamanya, Pro prabayar mulai ${proYearly.formattedMonthlyEquivalent}/bln, dan Lisensi sekali bayar ${formatIDR(licensePrice)}. Cek rinciannya.`,
  path: '/harga',
  keywords: [
    'harga aplikasi kasir UMKM',
    'aplikasi kasir gratis selamanya',
    'aplikasi kasir lisensi sekali bayar',
    'paket kasir offline',
  ],
})

const pricingFaqSchema = buildFaqPageSchema(
  faqItems.map((item) => ({
    question: item.question.id,
    answer: item.answer.id,
  }))
)

const breadcrumbSchema = buildBreadcrumbSchema([
  { name: 'Beranda', path: '/' },
  { name: 'Harga', path: '/harga' },
])

export default function HargaPage() {
  return (
    <>
      <JsonLd data={buildSoftwareApplicationSchema()} />
      <JsonLd data={pricingFaqSchema} />
      <JsonLd data={breadcrumbSchema} />
      <PricingPageView />
    </>
  )
}
