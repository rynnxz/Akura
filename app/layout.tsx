import { Analytics } from '@vercel/analytics/next'
import type { Metadata } from 'next'
import { Bricolage_Grotesque, Schibsted_Grotesk, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'
import { Toaster } from '@/components/ui/sonner'
import { LanguageProvider } from '@/lib/language-context'
import { JsonLd } from '@/components/seo/json-ld'
import { SITE_URL, BRAND_NAME, BRAND_DESCRIPTION, CREATOR_NAME } from '@/lib/site-config'
import { buildOrganizationSchema, buildFounderSchema, buildWebSiteSchema } from '@/lib/seo'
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
})

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
  weight: ['500', '700'],
})

const defaultTitle = `${BRAND_NAME} | Kasir Offline untuk Warung & UMKM`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${BRAND_NAME}`,
  },
  description: BRAND_DESCRIPTION,
  authors: [{ name: CREATOR_NAME, url: SITE_URL }],
  creator: CREATOR_NAME,
  publisher: BRAND_NAME,
  keywords: [
    'AKURA POS',
    'Akbar Riansyah',
    'aplikasi kasir offline',
    'aplikasi kasir UMKM gratis',
    'aplikasi kasir tanpa internet',
    'aplikasi POS warung',
    'aplikasi kasir warkop',
    'aplikasi kasir android ringan',
    'kasir dengan scan barcode',
    'aplikasi kasir lisensi sekali bayar',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: defaultTitle,
    description: BRAND_DESCRIPTION,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: defaultTitle,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: defaultTitle,
    description: BRAND_DESCRIPTION,
    images: ['/opengraph-image'],
  },
  robots: {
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
  icons: {
    icon: [
      {
        url: '/favicon.png',
        type: 'image/png',
        sizes: '1080x1080',
      },
    ],
    shortcut: '/favicon.png',
    apple: [
      {
        url: '/favicon.png',
        sizes: '1080x1080',
        type: 'image/png',
      },
    ],
  },
}

const globalGraphSchema = {
  '@context': 'https://schema.org',
  '@graph': [buildOrganizationSchema(), buildFounderSchema(), buildWebSiteSchema()],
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
        <link rel="alternate" type="text/plain" title="AKURA POS LLMs.txt" href="/llms.txt" />
        <Script src="/theme-init.js" strategy="beforeInteractive" />
        <JsonLd data={globalGraphSchema} />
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
