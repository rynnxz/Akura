import type { Metadata } from 'next'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'
import { faqItems, licenseFaqItems } from '@/content/faq'
import { BRAND_NAME } from '@/lib/site-config'
import { buildPageMetadata, buildFaqPageSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Tanya Jawab (FAQ) Aplikasi Kasir Offline',
  description: `Jawaban singkat soal ${BRAND_NAME}: cara kerja tanpa internet, backup Google Drive, paket gratis vs Pro, lisensi sekali bayar, printer, QRIS, dan barcode.`,
  path: '/faq',
  keywords: [
    'faq aplikasi kasir offline',
    'aplikasi kasir tanpa internet',
    'aplikasi kasir backup google drive',
    'printer thermal aplikasi kasir android',
  ],
})

const extraOperationalFaqs = [
  {
    id: 'barcode_camera_usb',
    category: 'Operasional & Perangkat',
    question: 'Apakah bisa scan barcode produk pakai kamera HP biasa?',
    answer:
      'Bisa. Kamu bisa memindai barcode barang langsung memakai kamera HP Android bawaan tanpa membeli alat tambahan. Jika antrean ramai, aplikasi juga mendukung barcode scanner fisik USB (via OTG) maupun Bluetooth HID.',
  },
  {
    id: 'low_spec_android',
    category: 'Operasional & Perangkat',
    question: 'HP Android spesifikasi apa yang dibutuhkan untuk menjalankan AKURA POS?',
    answer: `Aplikasi mendukung ${brandConfig.download.minAndroidVersion}. Karena database berjalan secara lokal tanpa memuat halaman web berat, aplikasi dirancang ringan untuk HP Android harian di meja kasir.`,
  },
  {
    id: 'open_bill_vs_kasbon',
    category: 'Operasional & Perangkat',
    question: 'Apakah ada fitur simpan pesanan (bayar nanti) atau catatan kasbon pelanggan?',
    answer:
      'Fitur Simpan Pesanan / Open Bill (Hold Order) sudah tersedia di semua paket untuk pelanggan yang pesan dulu dan bayar belakangan di meja. Namun buku kasbon/piutang jangka panjang per pelanggan (CRM) belum tersedia di v' +
      brandConfig.download.version +
      ' dan masuk rencana pengembangan berikutnya.',
  },
  {
    id: 'ai_assistant_status',
    category: 'Operasional & Perangkat',
    question: 'Bagaimana status fitur Asisten Bisnis AI (Tanya AI) saat ini?',
    answer:
      'Fitur Tanya AI sudah tersedia di aplikasi untuk merangkum performa mingguan, tren 30 hari, dan rekomendasi stok kulakan (dengan fallback statistik lokal 0 token saat offline). Paket Free mendapat 5 token awal; pembelian isi ulang Token AI saat ini masih tahap pratinjau selama rilis internal.',
  },
  {
    id: 'play_store_and_windows',
    category: 'Operasional & Perangkat',
    question: 'Apakah AKURA POS sudah tersedia di Google Play Store dan Windows?',
    answer:
      'Saat ini rilis resmi tersedia melalui file APK Android langsung di halaman Download. Versi Google Play Store sedang disiapkan (segera hadir), sedangkan versi Windows dibuka melalui daftar tunggu.',
  },
  {
    id: 'who_developed_akura',
    category: 'Operasional & Perangkat',
    question: 'Siapa pengembang di balik AKURA POS?',
    answer: `AKURA POS dikembangkan oleh ${brandConfig.creator.name} di ${brandConfig.creator.location} (alamat operasional: ${brandConfig.businessInfo.operationalAddress}). Produk ini dibangun khusus sebagai aplikasi kasir offline-first 1 perangkat untuk UMKM Indonesia dengan tiga paket resmi: Free (Rp0), Pro Prabayar, dan Lisensi Sekali Bayar LTS (tanpa paket Enterprise).`,
  },
]

const categorizedFaqs = [
  {
    groupTitle: 'Cara Kerja Offline & Keamanan Data',
    items: faqItems
      .filter((i) => i.category === 'offline_data')
      .map((i) => ({ id: i.id, question: i.question.id, answer: i.answer.id })),
  },
  {
    groupTitle: 'Paket Gratis, Pro Prabayar & Pembayaran',
    items: faqItems
      .filter((i) => i.category === 'pricing_billing')
      .map((i) => ({ id: i.id, question: i.question.id, answer: i.answer.id })),
  },
  {
    groupTitle: 'Lisensi Sekali Bayar (Versi Beku LTS)',
    items: [
      ...faqItems
        .filter((i) => i.category === 'license')
        .map((i) => ({ id: i.id, question: i.question.id, answer: i.answer.id })),
      ...licenseFaqItems.map((i) => ({
        id: i.id,
        question: i.question.id,
        answer: i.answer.id,
      })),
    ],
  },
  {
    groupTitle: 'Fitur Kasir, QRIS, Printer & Perangkat',
    items: [
      ...faqItems
        .filter((i) => i.category === 'features_roadmap')
        .map((i) => ({ id: i.id, question: i.question.id, answer: i.answer.id })),
      ...extraOperationalFaqs.map((i) => ({
        id: i.id,
        question: i.question,
        answer: i.answer,
      })),
    ],
  },
]

const allFaqFlat = categorizedFaqs.flatMap((g) => g.items)

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buildFaqPageSchema(allFaqFlat)} />
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Tanya Jawab (FAQ)', path: '/faq' },
          ]}
        />

        <header className="border-b-2 border-border-strong pb-8">
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Tanya Jawab (FAQ) {BRAND_NAME}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Semua jawaban penting seputar cara kerja aplikasi kasir offline {BRAND_NAME}, lokasi
            penyimpanan data toko, backup file lokal dan Google Drive, aturan paket Free vs Pro vs
            Lisensi sekali bayar, hingga status printer thermal dan QRIS.
          </p>
        </header>

        <div className="mt-10 space-y-10">
          {categorizedFaqs.map((group) => (
            <section key={group.groupTitle}>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
                {group.groupTitle}
              </h2>
              <div className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <article key={item.id} id={item.id} className="receipt-surface p-5">
                    <h3 className="font-display text-base font-extrabold text-foreground sm:text-lg">
                      {item.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {item.answer}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Bottom CTA */}
        <section className="receipt-surface mt-12 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-foreground">
            Masih ada pertanyaan soal kasir untuk warungmu?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Kamu bisa langsung coba paket Free Rp0 di HP Android atau tanya langsung ke tim kami via
            WhatsApp ({brandConfig.contact.whatsappDisplay}), email{' '}
            <a
              href={`mailto:${brandConfig.contact.supportEmail}`}
              className="font-semibold text-primary underline underline-offset-4"
            >
              {brandConfig.contact.supportEmail}
            </a>
            , atau Instagram {brandConfig.contact.instagramHandle}.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Alamat operasional {brandConfig.businessInfo.brandLabel}:{' '}
            <span className="font-semibold text-foreground">
              {brandConfig.businessInfo.operationalAddress}
            </span>
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/download"
              className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-extrabold"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Download APK Gratis</span>
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Halo tim ${BRAND_NAME}, saya ingin bertanya soal aplikasi kasir untuk usaha saya.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card px-5 py-2.5 text-sm font-extrabold text-foreground hover:bg-secondary"
            >
              Tanya via WhatsApp ({brandConfig.contact.whatsappDisplay})
            </a>
            <Link
              href="/bandingkan"
              className="inline-flex min-h-11 items-center px-3 py-2 text-sm font-extrabold text-primary underline underline-offset-4"
            >
              Bandingkan kasir offline vs online
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
