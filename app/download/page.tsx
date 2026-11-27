import type { Metadata } from 'next'
import Link from 'next/link'
import { Download, ShieldCheck, Smartphone, HardDrive } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { WaitlistForm } from '@/components/akura/waitlist-form'
import { brandConfig } from '@/config/brand'
import { BRAND_NAME, DOWNLOAD_APK_URL, APP_VERSION } from '@/lib/site-config'
import { buildPageMetadata, buildSoftwareApplicationSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Download Aplikasi Kasir Android Gratis (APK)',
  description: `Unduh ${BRAND_NAME} v${APP_VERSION} APK resmi untuk Android gratis selamanya. Kasir offline ringan untuk warung, warkop, dan UMKM tanpa kartu kredit.`,
  path: '/download',
  keywords: [
    'download aplikasi kasir android ringan',
    'download apk aplikasi kasir offline',
    'aplikasi kasir UMKM gratis',
    'aplikasi kasir tanpa internet android',
  ],
})

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buildSoftwareApplicationSchema()} />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Download APK Android', path: '/download' },
          ]}
        />

        {/* Hero Download Box */}
        <section className="grid items-start gap-8 border-b-2 border-border-strong pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
              Download {BRAND_NAME} untuk Android (Gratis)
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Pasang file APK resmi {BRAND_NAME} v{APP_VERSION} langsung di HP Android kasirmu.
              Paket Free bisa langsung dipakai selamanya untuk transaksi kasir offline tanpa batas
              harian, tanpa wajib kartu kredit, dan tanpa internet saat melayani pembeli.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={DOWNLOAD_APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-stamp inline-flex min-h-12 items-center gap-2.5 px-6 py-3 text-base font-extrabold"
              >
                <Download className="size-5" aria-hidden="true" />
                <span>Download APK v{APP_VERSION}</span>
              </a>
              <Link
                href="/rilis"
                className="inline-flex min-h-12 items-center border-2 border-border-strong bg-card px-5 py-3 text-sm font-extrabold text-foreground hover:bg-secondary"
              >
                Lihat catatan rilis
              </Link>
            </div>
          </div>

          <aside className="receipt-ticket receipt-zigzag-bottom p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-extrabold text-foreground">
              Informasi File Rilis Resmi
            </h2>
            <dl className="mt-4 space-y-2.5 border-t-2 border-dashed border-border-strong pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Versi rilis</dt>
                <dd className="font-tabular font-extrabold text-foreground">
                  v{APP_VERSION} (Build #{brandConfig.download.buildNumber})
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Tanggal rilis</dt>
                <dd className="font-tabular font-extrabold text-foreground">
                  {brandConfig.download.releaseDateLabel.id}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Syarat perangkat</dt>
                <dd className="text-right font-semibold text-foreground">
                  {brandConfig.download.minAndroidVersion}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Google Play Store</dt>
                <dd className="font-tabular font-extrabold text-primary">Segera Hadir</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-muted-foreground">Desktop Windows</dt>
                <dd className="font-tabular font-extrabold text-foreground">Daftar Tunggu</dd>
              </div>
              {brandConfig.download.sha256Checksum && (
                <div className="border-t border-dashed border-border pt-2">
                  <dt className="text-muted-foreground">SHA-256 Checksum</dt>
                  <dd className="mt-1 break-all font-tabular text-[11px] font-bold text-foreground">
                    {brandConfig.download.sha256Checksum}
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </section>

        {/* 3 Install Steps */}
        <section aria-labelledby="cara-instal" className="py-10">
          <h2 id="cara-instal" className="font-display text-2xl font-extrabold text-foreground">
            Bagaimana cara instal APK {BRAND_NAME} di HP Android?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Karena versi Google Play Store masih disiapkan, instalasi dilakukan langsung dari file
            APK resmi domain <code className="font-tabular font-bold">download.akura.my.id</code>.
          </p>

          <ol className="mt-6 grid gap-4 md:grid-cols-3">
            <li className="receipt-surface p-5">
              <div className="flex items-center gap-2 text-primary">
                <Download className="size-5" aria-hidden="true" />
                <span className="font-tabular text-xs font-extrabold uppercase">Langkah 01</span>
              </div>
              <h3 className="mt-2 font-display text-base font-extrabold text-foreground">
                Unduh file akura.apk
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Tekan tombol Download APK di atas dari browser HP Android (Chrome atau browser
                bawaan) lalu tunggu unduhan selesai.
              </p>
            </li>
            <li className="receipt-surface p-5">
              <div className="flex items-center gap-2 text-primary">
                <ShieldCheck className="size-5" aria-hidden="true" />
                <span className="font-tabular text-xs font-extrabold uppercase">Langkah 02</span>
              </div>
              <h3 className="mt-2 font-display text-base font-extrabold text-foreground">
                Izinkan instal dari browser
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Buka file <code className="font-tabular font-bold">akura.apk</code>. Jika Android
                meminta izin pemasangan dari sumber tidak dikenal, aktifkan izin untuk browser lalu
                tekan Instal.
              </p>
            </li>
            <li className="receipt-surface p-5">
              <div className="flex items-center gap-2 text-primary">
                <Smartphone className="size-5" aria-hidden="true" />
                <span className="font-tabular text-xs font-extrabold uppercase">Langkah 03</span>
              </div>
              <h3 className="mt-2 font-display text-base font-extrabold text-foreground">
                Isi nama toko dan langsung jualan
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                Masukkan daftar menu atau barang warung (hingga 30 produk di paket Free), lalu mulai
                catat transaksi meski tanpa koneksi internet.
              </p>
            </li>
          </ol>
        </section>

        {/* Backup & Safety Note */}
        <section
          aria-labelledby="keamanan-data"
          className="grid gap-6 border-y-2 border-border-strong py-10 md:grid-cols-2"
        >
          <div className="receipt-surface p-6">
            <HardDrive className="size-5 text-primary" aria-hidden="true" />
            <h2 id="keamanan-data" className="mt-3 font-display text-xl font-extrabold text-foreground">
              Bagaimana cara menjaga data toko biar tidak hilang?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Semua transaksi tersimpan di penyimpanan internal HP agar tetap jalan saat offline.
              Biasakan mengekspor file cadangan{' '}
              <code className="font-tabular font-bold">{brandConfig.backupExtension}</code> secara
              berkala ke flashdisk, kartu SD, atau simpan di perangkat lain. Di paket Pro dan
              Lisensi, kamu juga bisa mengaktifkan backup ke Google Drive milikmu sendiri.
            </p>
          </div>

          <div className="receipt-surface p-6">
            <h2 className="font-display text-xl font-extrabold text-foreground">
              Apakah nanti bisa pindah ke Pro atau Lisensi sekali bayar?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Bisa. Semua barang dan catatan transaksi dari paket Free tetap terbawa. Jika butuh
              lebih dari 30 produk, ekspor laporan PDF/Excel, atau versi Windows tanpa internet,
              daftarkan nomor WhatsApp di bawah untuk mendapat kabar saat pembukaan Pro dan Lisensi.
            </p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-extrabold">
              <Link href="/harga" className="text-primary underline underline-offset-4">
                Lihat harga Pro &amp; Lisensi
              </Link>
              <Link href="/fitur" className="text-primary underline underline-offset-4">
                Cek daftar fitur lengkap
              </Link>
              <Link href="/faq" className="text-primary underline underline-offset-4">
                Baca FAQ instalasi &amp; data
              </Link>
            </div>
          </div>
        </section>

        {/* Waitlist Section for Pro / License / Windows */}
        <section id="waitlist" className="pt-10">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-extrabold text-foreground">
              Butuh versi Windows, paket Pro, atau Lisensi sekali bayar?
            </h2>
            <p className="mt-2 mb-6 text-sm text-muted-foreground">
              Tinggalkan kontak WhatsApp agar tim kami mengabari begitu kuota resmi dibuka.
            </p>
            <WaitlistForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
