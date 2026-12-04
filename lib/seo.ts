import type { Metadata } from 'next'
import { brandConfig } from '../config/brand.ts'
import { pricingConfig, getProPeriodSummary } from '../content/pricing.ts'
import {
  SITE_URL,
  BRAND_NAME,
  BRAND_DESCRIPTION,
  DOWNLOAD_APK_URL,
  APP_VERSION,
  SOCIAL_SAME_AS,
  absoluteUrl,
} from './site-config.ts'

export interface PageMetadataInput {
  title: string
  description: string
  path: string
  type?: 'website' | 'article'
  keywords?: string[]
  publishedTime?: string
  modifiedTime?: string
  noIndex?: boolean
  useAbsoluteTitle?: boolean
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = 'website',
  keywords,
  publishedTime,
  modifiedTime,
  noIndex = false,
  useAbsoluteTitle = false,
}: PageMetadataInput): Metadata {
  const canonicalUrl = absoluteUrl(path)
  const fullTitle = useAbsoluteTitle ? title : `${title} | ${BRAND_NAME}`

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: path,
      languages: {
        'id-ID': path,
      },
    },
    openGraph: {
      type,
      locale: 'id_ID',
      url: canonicalUrl,
      siteName: BRAND_NAME,
      title: fullTitle,
      description,
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/opengraph-image'],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  }
}

export const ORG_ID = `${SITE_URL}/#organization`
export const FOUNDER_ID = `${SITE_URL}/#founder`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const APP_ID = `${SITE_URL}/#software`

export function buildFounderSchema() {
  return {
    '@type': 'Person',
    '@id': FOUNDER_ID,
    name: brandConfig.creator.name,
    jobTitle: 'Founder & Software Developer',
    description: `${brandConfig.creator.name} adalah pengembang dan pendiri ${BRAND_NAME}, aplikasi kasir (POS) offline-first untuk UMKM Indonesia yang berbasis di ${brandConfig.creator.location}.`,
    url: SITE_URL,
    email: brandConfig.contact.supportEmail,
    worksFor: {
      '@id': ORG_ID,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: brandConfig.businessInfo.addressLocality,
      addressRegion: brandConfig.businessInfo.addressRegion,
      addressCountry: 'ID',
    },
  }
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: BRAND_NAME,
    alternateName: ['AKURA', 'Akura POS', 'Aplikasi Kasir AKURA'],
    url: SITE_URL,
    description: BRAND_DESCRIPTION,
    founder: {
      '@id': FOUNDER_ID,
    },
    logo: {
      '@type': 'ImageObject',
      url: `${SITE_URL}${brandConfig.logo.src}`,
      width: 1080,
      height: 1080,
    },
    email: brandConfig.contact.supportEmail,
    ...(!brandConfig.businessInfo.isAddressPlaceholder
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: brandConfig.businessInfo.operationalAddress,
            addressLocality: brandConfig.businessInfo.addressLocality,
            addressRegion: brandConfig.businessInfo.addressRegion,
            postalCode: brandConfig.businessInfo.postalCode,
            addressCountry: 'ID',
          },
        }
      : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: `+${brandConfig.contact.whatsappNumber}`,
      contactType: 'customer support',
      availableLanguage: ['Indonesian', 'English'],
    },
    ...(SOCIAL_SAME_AS.length > 0 ? { sameAs: SOCIAL_SAME_AS } : {}),
  }
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: BRAND_NAME,
    alternateName: ['AKURA', 'Akura POS'],
    url: SITE_URL,
    description: BRAND_DESCRIPTION,
    inLanguage: 'id-ID',
    creator: {
      '@id': FOUNDER_ID,
    },
    publisher: {
      '@id': ORG_ID,
    },
  }
}

export function buildSoftwareApplicationSchema() {
  const freeTier = pricingConfig.tiers.free
  const proMonthly = getProPeriodSummary('monthly')
  const proSixMonths = getProPeriodSummary('sixMonths')
  const proYearly = getProPeriodSummary('yearly')
  const licenseTier = pricingConfig.tiers.license
  const activeLicensePrice = licenseTier.earlyBird.enabled
    ? licenseTier.earlyBird.priceIDR
    : licenseTier.regularPriceIDR

  return {
    '@context': 'https://schema.org',
    '@type': ['SoftwareApplication', 'MobileApplication'],
    '@id': APP_ID,
    name: BRAND_NAME,
    alternateName: ['AKURA', 'Akura POS', 'Aplikasi Kasir AKURA'],
    url: SITE_URL,
    applicationCategory: 'BusinessApplication',
    operatingSystem: brandConfig.download.minAndroidVersion,
    softwareVersion: APP_VERSION,
    datePublished: brandConfig.download.releaseDateISO,
    inLanguage: 'id',
    isAccessibleForFree: true,
    downloadUrl: DOWNLOAD_APK_URL,
    installUrl: `${SITE_URL}/download`,
    releaseNotes: `${SITE_URL}/rilis`,
    screenshot: [
      `${SITE_URL}/screens/kasir.png`,
      `${SITE_URL}/screens/analitik.png`,
      `${SITE_URL}/screens/profil-usaha.png`,
    ],
    description:
      'Aplikasi kasir (POS) offline-first buatan Akbar Riansyah di Medan, Indonesia untuk UMKM: transaksi lokal tanpa internet di 1 perangkat per toko, Open Bill / Simpan Pesanan, scan barcode kamera HP & USB/Bluetooth HID, Split Bill, shift kasir, harga grosir bertingkat, laporan laba-rugi, dan backup lokal (.akura) maupun Google Drive pribadi. Paket resmi: Free, Pro Prabayar, dan Lisensi Sekali Bayar LTS (belum tersedia multi-cabang/multi-staf atau paket Enterprise).',
    author: {
      '@id': FOUNDER_ID,
    },
    creator: {
      '@id': FOUNDER_ID,
    },
    featureList: [
      'Transaksi kasir 100% offline tanpa batas harian',
      'Scan barcode kamera HP dan scanner USB/Bluetooth HID',
      'Split Bill patungan (Bagi Rata, Per Item, Nominal Kustom)',
      'Buka/Tutup Shift kasir dan cek selisih uang laci',
      'Harga grosir bertingkat otomatis berdasarkan jumlah beli',
      'Simpan Pesanan / Open Bill untuk meja warkop',
      'Manajemen stok, buku besar mutasi stok, dan stock opname',
      'Laporan laba-rugi otomatis dan kalkulator HPP',
      'Backup file lokal (.akura) dan backup otomatis ke Google Drive pribadi',
      'Struk digital WhatsApp, PDF, dan dialog cetak sistem 58mm/80mm',
    ],
    publisher: {
      '@id': ORG_ID,
    },
    offers: [
      {
        '@type': 'Offer',
        name: freeTier.name.id,
        price: String(freeTier.priceIDR),
        priceCurrency: pricingConfig.currency,
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/download`,
        description: freeTier.subtitle.id,
      },
      {
        '@type': 'Offer',
        name: `${pricingConfig.tiers.pro.name.id} (${proMonthly.label.id})`,
        price: String(proMonthly.priceIDR),
        priceCurrency: pricingConfig.currency,
        availability: 'https://schema.org/PreOrder',
        url: `${SITE_URL}/harga`,
        description: proMonthly.billingNote.id,
      },
      {
        '@type': 'Offer',
        name: `${pricingConfig.tiers.pro.name.id} (${proSixMonths.label.id})`,
        price: String(proSixMonths.priceIDR),
        priceCurrency: pricingConfig.currency,
        availability: 'https://schema.org/PreOrder',
        url: `${SITE_URL}/harga`,
        description: proSixMonths.billingNote.id,
      },
      {
        '@type': 'Offer',
        name: `${pricingConfig.tiers.pro.name.id} (${proYearly.label.id})`,
        price: String(proYearly.priceIDR),
        priceCurrency: pricingConfig.currency,
        availability: 'https://schema.org/PreOrder',
        url: `${SITE_URL}/harga`,
        description: proYearly.billingNote.id,
      },
      {
        '@type': 'Offer',
        name: licenseTier.earlyBird.enabled
          ? `${licenseTier.name.id} Early-Bird`
          : licenseTier.name.id,
        price: String(activeLicensePrice),
        priceCurrency: pricingConfig.currency,
        availability: 'https://schema.org/PreOrder',
        url: `${SITE_URL}/lisensi`,
        description: licenseTier.corePromise.id,
      },
    ],
  }
}

export function buildFaqPageSchema(
  items: Array<{ question: string; answer: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export interface BreadcrumbItem {
  name: string
  path: string
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export interface BlogPostingSchemaInput {
  slug: string
  title: string
  description: string
  publishedAt: string
  updatedAt: string
  category: string
  keywords: string[]
}

export function buildBlogPostingSchema(article: BlogPostingSchemaInput) {
  const url = absoluteUrl(`/blog/${article.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.description,
    url,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    inLanguage: 'id-ID',
    articleSection: article.category,
    keywords: article.keywords.join(', '),
    image: `${SITE_URL}/opengraph-image`,
    author: {
      '@type': 'Person',
      '@id': FOUNDER_ID,
      name: brandConfig.creator.name,
      url: SITE_URL,
    },
    publisher: {
      '@id': ORG_ID,
    },
  }
}
