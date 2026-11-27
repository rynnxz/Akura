import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Bricolage_Grotesque, Schibsted_Grotesk, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import { Toaster } from '@/components/ui/sonner'
import { LanguageProvider } from '@/lib/language-context'
import { brandConfig } from '@/config/brand'
import { faqItems } from '@/content/faq'
import './globals.css'

const bricolageGrotesque = Bricolage_Grotesque({
  variable: '--font-bricolage',
  subsets: ['latin'],
  display: 'swap',
  weight: ['700', '800'],
})

const schibstedGrotesk = Schibsted_Grotesk({
  variable: '--font-schibsted',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(brandConfig.siteUrl),
  title: {
    default: `${brandConfig.productName} | Kasir yang Tetap Jalan Walau WiFi Warkop Mati`,
    template: `%s | ${brandConfig.productName}`,
  },
  description:
    'Kasir offline untuk warkop, kedai kopi, dan toko grosir. Catat transaksi, patungan (Split Bill), tutup shift, lihat untung bersih, dan harga grosir bertingkat tanpa internet.',
  keywords: [
    'kasir offline',
    'aplikasi kasir UMKM',
    'kasir warkop',
    'aplikasi kasir tanpa internet',
    'kasir split bill patungan',
    'aplikasi kasir sekali bayar',
    'kasir harga grosir bertingkat',
    'POS offline Indonesia',
  ],
  alternates: {
    canonical: '/',
    languages: {
      'id-ID': '/',
      'en-US': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    url: brandConfig.siteUrl,
    siteName: brandConfig.productName,
    title: `${brandConfig.productName} | Kasir yang Tetap Jalan Walau WiFi Warkop Mati`,
    description:
      'Catat, patungan, tutup shift, lihat untung. Semua tanpa internet. Mulai gratis, Pro prabayar, atau Lisensi sekali bayar.',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${brandConfig.productName} | Kasir Offline Warung & Kedai Kopi`,
    description:
      'Catat, patungan, tutup shift, lihat untung. Semua tanpa internet.',
  },
  icons: {
    icon: [
      {
        url: '/favicon.png',
        type: 'image/png',
      },
    ],
    apple: '/favicon.png',
  },
}

const jsonLdData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: brandConfig.productName,
      url: brandConfig.siteUrl,
      logo: `${brandConfig.siteUrl}${brandConfig.logo.src}`,
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: `+${brandConfig.contact.whatsappNumber}`,
        contactType: 'customer support',
        availableLanguage: ['Indonesian', 'English'],
      },
      sameAs: [brandConfig.contact.instagramUrl],
    },
    {
      '@type': 'SoftwareApplication',
      name: brandConfig.productName,
      operatingSystem: brandConfig.download.minAndroidVersion,
      applicationCategory: 'BusinessApplication',
      softwareVersion: brandConfig.download.version,
      description:
        'Kasir offline-first untuk UMKM Indonesia dengan fitur patungan Split Bill, rekonsiliasi kas shift, harga grosir bertingkat, laporan laba-rugi otomatis, dan backup ke Google Drive pribadi.',
      offers: [
        {
          '@type': 'Offer',
          name: 'Free',
          price: '0',
          priceCurrency: 'IDR',
        },
        {
          '@type': 'Offer',
          name: 'Pro Bulanan',
          price: '49000',
          priceCurrency: 'IDR',
        },
        {
          '@type': 'Offer',
          name: 'Lisensi Sekali Bayar (Early-Bird)',
          price: '449000',
          priceCurrency: 'IDR',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqItems.slice(0, 5).map((item) => ({
        '@type': 'Question',
        name: item.question.id,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer.id,
        },
      })),
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      className={`${bricolageGrotesque.variable} ${schibstedGrotesk.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdData) }}
        />
      </head>
      <body className="bg-background font-sans text-foreground antialiased">
        <LanguageProvider>
          {children}
          <Toaster position="top-center" richColors />
        </LanguageProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
