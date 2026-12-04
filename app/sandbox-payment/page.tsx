import type { Metadata } from 'next'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { SandboxPaymentView } from '@/components/akura/sandbox-payment-view'
import { BRAND_NAME } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Uji Pembayaran Duitku Sandbox',
  description: `Halaman pengujian pembayaran Duitku Sandbox untuk verifikasi merchant ${BRAND_NAME}. Khusus uji coba, tanpa transaksi produksi.`,
  path: '/sandbox-payment',
  noIndex: true,
})

interface SandboxPaymentPageProps {
  searchParams: Promise<{
    merchantOrderId?: string
    resultCode?: string
    reference?: string
  }>
}

export default async function SandboxPaymentPage({
  searchParams,
}: SandboxPaymentPageProps) {
  const resolved = await searchParams
  const initialOrderId =
    typeof resolved.merchantOrderId === 'string' ? resolved.merchantOrderId.trim() : ''
  const initialResultCode =
    typeof resolved.resultCode === 'string' ? resolved.resultCode.trim() : ''
  const initialReference =
    typeof resolved.reference === 'string' ? resolved.reference.trim() : ''

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Uji Pembayaran Duitku Sandbox', path: '/sandbox-payment' },
          ]}
        />
        <SandboxPaymentView
          initialOrderId={initialOrderId}
          initialResultCode={initialResultCode}
          initialReference={initialReference}
        />
      </main>
      <Footer />
    </div>
  )
}
