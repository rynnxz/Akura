import type { Metadata } from 'next'
import Link from 'next/link'
import { Check, X, Download } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { pricingConfig, formatIDR, getProPeriodSummary } from '@/content/pricing'
import { BRAND_NAME } from '@/lib/site-config'
import { buildPageMetadata, buildFaqPageSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Bandingkan Kasir Offline vs Online & Gratis',
  description:
    'Perbandingan objektif kasir offline-first vs kasir online/cloud, serta aplikasi kasir gratis vs langganan vs lisensi sekali bayar untuk UMKM Indonesia.',
  path: '/bandingkan',
  keywords: [
    'kasir offline vs online',
    'aplikasi kasir gratis vs berbayar',
    'aplikasi kasir sekali bayar vs langganan',
    'pilih aplikasi POS UMKM',
  ],
})

const offlineVsOnlineRows = [
  {
    aspek: 'Saat WiFi mati atau sinyal hilang',
    offline: 'Transaksi, kembalian, stok, dan shift tetap jalan normal di perangkat.',
    online: 'Sering macet, lambat memuat katalog, atau gagal menyimpan transaksi sampai sinyal kembali.',
  },
  {
    aspek: 'Kecepatan di jam ramai',
    offline: 'Instan karena membaca database lokal langsung di HP/laptop kasir.',
    online: 'Bergantung pada ping internet dan stabilitas server penyedia.',
  },
  {
    aspek: 'Kepemilikan data toko',
    offline: 'Tersimpan di perangkat pemilik, bisa diekspor ke file lokal (.akura) atau Google Drive pribadi.',
    online: 'Tersimpan di server penyedia; akses data sering terbatas jika berhenti berlangganan.',
  },
  {
    aspek: 'Biaya kuota & perangkat',
    offline: 'Hemat kuota harian; cukup online sesekali jika ingin backup Google Drive.',
    online: 'Wajib koneksi internet stabil sepanjang jam buka warung.',
  },
  {
    aspek: 'Sinkronisasi multi-cabang real-time',
    offline: 'Belum tersedia pada kasir offline 1 perangkat seperti AKURA POS v1.0.14.',
    online: 'Keunggulan utama kasir cloud: pemilik bisa pantau banyak cabang sekaligus secara langsung.',
  },
]

const pricingModelRows = [
  {
    model: 'Gratis (Free Selamanya)',
    cocokUntuk: 'Warung pemula, gerobak, atau booth kampus dengan menu <= 30 produk.',
    kelebihan: 'Rp0 tanpa biaya rutin, langsung belajar rapi mencatat omzet dan shift kasir.',
    keterbatasan: 'Batas jumlah produk (30 di AKURA), riwayat layar 30 hari, belum ada ekspor PDF/Excel.',
  },
  {
    model: 'Prabayar / Langganan (Pro)',
    cocokUntuk: 'Warkop ramai, kedai kopi, atau toko dengan ratusan hingga ribuan barang.',
    kelebihan: 'Dapat pembaruan fitur baru, backup Google Drive otomatis, laporan PDF/Excel penuh, dan kuota Token AI bulanan.',
    keterbatasan: 'Ada biaya perpanjangan berkala (di AKURA bersifat prabayar non-auto-debit mulai Rp37.500/bln).',
  },
  {
    model: 'Lisensi Sekali Bayar (Beli Putus)',
    cocokUntuk: 'Toko kelontong/grosir yang memakai 1 perangkat kasir offline dan tidak mau tagihan bulanan.',
    kelebihan: 'Bayar sekali pakai selamanya di 1 perangkat, aktivasi offline tanpa ping server.',
    keterbatasan: 'Versi beku (tidak mendapat tambahan fitur baru setelah versi LTS, hanya patch kritis 12 bulan).',
  },
]

const compareFaqs = [
  {
    question: 'Mana yang lebih cocok untuk warung di area sinyal susah: kasir offline atau online?',
    answer:
      'Untuk warung di gang, pasar tradisional, atau pinggir jalan dengan sinyal tidak stabil, kasir offline-first lebih aman karena antrean pembeli tidak pernah tertahan oleh gangguan WiFi atau kuota habis.',
  },
  {
    question: 'Kapan usaha sebaiknya memilih aplikasi kasir cloud/online dibanding AKURA POS?',
    answer:
      'Pilih kasir cloud/online jika saat ini kamu sudah mengoperasikan banyak cabang sekaligus, membutuhkan pantauan omzet antar-cabang secara real-time dari jarak jauh, atau memakai banyak kasir paralel dalam satu toko.',
  },
  {
    question: 'Apakah di AKURA POS data akan hilang jika saya berhenti memakai paket Pro?',
    answer:
      'Tidak. Saat masa aktif Pro prabayar berakhir, akun kembali ke aturan Free tanpa menghapus produk yang sudah tersimpan. Barang di atas batas 30 produk tetap bisa dijual di layar kasir.',
  },
]

export default function BandingkanPage() {
  const proMonthly = getProPeriodSummary('monthly')
  const proYearly = getProPeriodSummary('yearly')
  const licensePrice = pricingConfig.tiers.license.earlyBird.enabled
    ? pricingConfig.tiers.license.earlyBird.priceIDR
    : pricingConfig.tiers.license.regularPriceIDR

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buildFaqPageSchema(compareFaqs)} />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Bandingkan', path: '/bandingkan' },
          ]}
        />

        <header className="border-b-2 border-border-strong pb-8">
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Kasir Offline vs Online dan Gratis vs Berbayar
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Tidak semua warung membutuhkan kasir cloud yang mahal, dan tidak semua toko cocok memakai
            kasir offline 1 perangkat. Halaman ini membandingkan kelebihan dan batas masing-masing
            model secara apa adanya supaya kamu bisa memilih sistem kasir yang pas untuk usahamu.
          </p>
        </header>

        {/* Table 1: Offline vs Online */}
        <section aria-labelledby="offline-vs-online" className="py-10">
          <h2 id="offline-vs-online" className="font-display text-2xl font-extrabold text-foreground">
            Apa bedanya aplikasi kasir offline-first dan kasir online (cloud)?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Perbedaan utama ada di tempat penyimpanan data saat transaksi terjadi: langsung di
            perangkat kasir atau wajib mengirim ke server internet terlebih dahulu.
          </p>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="offline-vs-online"
            className="comparison-table-region receipt-surface mt-6"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead className="border-b-2 border-border-strong bg-secondary">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                    Aspek Operasional
                  </th>
                  <th scope="col" className="bg-accent/50 px-4 py-3.5 font-extrabold text-accent-foreground">
                    Kasir Offline-First (seperti {BRAND_NAME})
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                    Kasir Online / Cloud Penuh
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {offlineVsOnlineRows.map((row) => (
                  <tr key={row.aspek}>
                    <th scope="row" className="px-4 py-3.5 font-bold text-foreground">
                      {row.aspek}
                    </th>
                    <td className="bg-accent/15 px-4 py-3.5 text-foreground">{row.offline}</td>
                    <td className="px-4 py-3.5 text-muted-foreground">{row.online}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Table 2: Free vs Subscription vs One-Time */}
        <section
          aria-labelledby="gratis-vs-berbayar"
          className="border-t-2 border-border-strong py-10"
        >
          <h2 id="gratis-vs-berbayar" className="font-display text-2xl font-extrabold text-foreground">
            Lebih hemat mana: aplikasi kasir gratis, langganan, atau sekali bayar?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Di {BRAND_NAME}, ketiganya tersedia dengan aturan jelas: Free {formatIDR(0)} selamanya,
            Pro prabayar {proMonthly.formattedPrice}/30 hari (atau {proYearly.formattedPrice}/365
            hari, setara {proYearly.formattedMonthlyEquivalent}/bln), dan Lisensi sekali bayar{' '}
            {formatIDR(licensePrice)} (Early-Bird).
          </p>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="gratis-vs-berbayar"
            className="comparison-table-region receipt-surface mt-6"
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
              <thead className="border-b-2 border-border-strong bg-secondary">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                    Model Biaya
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                    Paling Cocok Untuk
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                    Kelebihan
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                    Keterbatasan
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pricingModelRows.map((row) => (
                  <tr key={row.model}>
                    <th scope="row" className="px-4 py-3.5 font-bold text-foreground">
                      {row.model}
                    </th>
                    <td className="px-4 py-3.5 text-foreground">{row.cocokUntuk}</td>
                    <td className="px-4 py-3.5 text-foreground">{row.kelebihan}</td>
                    <td className="px-4 py-3.5 text-muted-foreground">{row.keterbatasan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest Fit Check */}
        <section
          aria-labelledby="cocok-atau-tidak"
          className="border-t-2 border-border-strong py-10"
        >
          <h2 id="cocok-atau-tidak" className="font-display text-2xl font-extrabold text-foreground">
            Kapan {BRAND_NAME} cocok untukmu, dan kapan sebaiknya pilih aplikasi lain?
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="receipt-surface p-6">
              <h3 className="font-display text-lg font-extrabold text-success">
                Cocok pakai {BRAND_NAME} jika:
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground">
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <span>Usahamu berjalan di 1 meja kasir (warung, warkop, kedai kopi, gerobak, atau booth).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <span>Sinyal internet sering putus atau kamu tidak mau bergantung pada kuota harian.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <span>Kamu ingin data toko tetap milik sendiri (bisa diekspor ke USB atau Google Drive pribadi).</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="mt-0.5 size-4 shrink-0 text-success" aria-hidden="true" />
                  <span>Butuh Split Bill patungan, harga grosir bertingkat, scan barcode, dan hitung untung bersih.</span>
                </li>
              </ul>
            </div>

            <div className="receipt-surface p-6">
              <h3 className="font-display text-lg font-extrabold text-primary">
                Sebaiknya pilih kasir cloud lain dulu jika:
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-foreground">
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>Kamu sudah punya banyak cabang dan butuh pantauan stok/omzet lintas cabang secara langsung hari ini.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>Butuh sistem multi-kasir dengan banyak akun karyawan bersamaan dalam satu toko.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <X className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>Wajib memakai QRIS Dinamis otomatis per transaksi atau integrasi printer dapur (KDS) sekarang juga.</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Quick FAQ */}
        <section aria-labelledby="faq-bandingkan" className="border-t-2 border-border-strong py-10">
          <h2 id="faq-bandingkan" className="font-display text-2xl font-extrabold text-foreground">
            Pertanyaan yang sering muncul sebelum memilih
          </h2>
          <div className="mt-5 space-y-3">
            {compareFaqs.map((item) => (
              <article key={item.question} className="receipt-surface p-5">
                <h3 className="font-display text-base font-extrabold text-foreground">
                  {item.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/download"
              className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-extrabold"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Coba Gratis di Android</span>
            </Link>
            <Link
              href="/harga"
              className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card px-5 py-2.5 text-sm font-extrabold text-foreground hover:bg-secondary"
            >
              Lihat tabel harga lengkap
            </Link>
            <Link
              href="/blog/cara-memilih-aplikasi-kasir-untuk-warung"
              className="inline-flex min-h-11 items-center px-3 py-2 text-sm font-extrabold text-primary underline underline-offset-4"
            >
              Baca panduan memilih aplikasi kasir
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
