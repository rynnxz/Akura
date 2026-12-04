import type { Metadata } from 'next'
import { AlertCircle } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { brandConfig } from '@/config/brand'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Ketentuan Layanan',
  description: `Ketentuan Layanan ${brandConfig.productName}: aturan penggunaan paket Free, Pro prabayar, Lisensi Versi Beku (LTS), dan Token AI untuk UMKM.`,
  path: '/terms',
})

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Ketentuan Layanan', path: '/terms' },
          ]}
        />

        <div className="mt-4 flex items-start gap-2.5 border-2 border-border-strong bg-secondary/70 p-4 text-xs text-muted-foreground">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Dokumen Ketentuan Layanan tahap Prototype Release ({brandConfig.legal.entityNamePlaceholder}). Detail pendaftaran badan usaha resmi dilengkapi sebelum penagihan komersial dibuka.
          </span>
        </div>

        <article className="receipt-surface mt-6 rounded-xl p-6 sm:p-8">
          <p className="font-tabular text-xs font-bold uppercase tracking-wider text-primary">
            KETENTUAN LAYANAN • DIPERBARUI {brandConfig.legal.lastUpdatedISO}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-foreground sm:text-3xl">
            Ketentuan Layanan {brandConfig.productName}
          </h1>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-base font-extrabold text-foreground">
                1. Status Rilis Prototype (v{brandConfig.download.version})
              </h2>
              <p className="mt-2">
                Rilis saat ini merupakan versi prototype untuk pengujian operasional kasir dasar. Meskipun sistem pencatatan lokal dan cadangan telah diuji, pengguna disarankan melakukan pencadangan berkala ke file lokal (<code>{brandConfig.backupExtension}</code>) untuk menjaga keamanan pembukuan toko.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                2. Paket Free & Kebijakan Non-Destruktif
              </h2>
              <p className="mt-2">
                Paket Free dapat digunakan tanpa batas waktu dan tanpa batas jumlah transaksi kasir harian, dengan batas katalog maksimal 30 produk aktif dan riwayat laporan layar 30 hari terakhir.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                3. Paket Pro Prabayar
              </h2>
              <p className="mt-2">
                Paket Pro dijual dengan sistem prabayar (30, 180, atau 365 hari) tanpa penagihan otomatis (auto-debit). Setelah masa aktif berakhir, akun langsung kembali ke aturan Free. Pembelian dan perubahan paket ditutup selama rilis internal. Saat kembali ke Free, produk yang sudah dibuat di atas 30 item tidak dihapus dan tetap dapat dijual di layar kasir.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                4. Ketentuan Khusus Lisensi Sekali Bayar (Versi Beku / LTS)
              </h2>
              <p className="mt-2">
                Pembelian Lisensi memberikan hak pakai permanen atas versi rilis LTS pada 1 perangkat yang didaftarkan melalui mekanisme Kode Perangkat dan Kode Aktivasi. Paket Lisensi mencakup seluruh fitur kasir lokal Pro pada versi LTS tersebut, perbaikan bug data/keamanan kritis selama 12 bulan sejak pembelian, dukungan teknis WhatsApp selama 90 hari, pemindahan perangkat maksimal 2 kali bila perangkat lama rusak, serta garansi uang kembali 14 hari. Sebagai bukti lisensi sah, bagian bawah struk mencetak baris rapi &quot;Lisensi Resmi: &lt;Nama Toko&gt;&quot; tanpa footer promosi aplikasi. Paket Lisensi tidak mencakup pembaruan fitur baru setelah versi LTS maupun Token AI gratis bulanan.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                5. Ketentuan Masa Berlaku Token AI (Add-On)
              </h2>
              <p className="mt-2">
                Paket isi ulang Token AI berlaku di semua paket saat perangkat terhubung ke internet dan aktif selama 12 bulan sejak tanggal pembelian Token AI terakhir. Analisis statistik lokal saat perangkat offline tetap tersedia tanpa memotong saldo Token AI (0 Token).
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                6. Pengujian Integrasi Duitku Sandbox &amp; Informasi Pengelola
              </h2>
              <p className="mt-2">
                Halaman <code>/sandbox-payment</code> hanya melayani simulasi pembayaran di lingkungan Duitku Sandbox untuk keperluan pengujian dan verifikasi merchant. Transaksi di halaman tersebut tidak memungut dana sungguhan dan tidak mengaktifkan paket Pro maupun Lisensi produksi.
              </p>
              <p className="mt-2">
                Pengelola: <strong className="text-foreground">{brandConfig.businessInfo.brandLabel}</strong> ({brandConfig.productName}). Website resmi:{' '}
                <a href={`${brandConfig.siteUrl}/`} className="font-semibold text-primary underline">
                  {brandConfig.siteUrl}/
                </a>
                . Email dukungan:{' '}
                <a
                  href={`mailto:${brandConfig.contact.supportEmail}`}
                  className="font-semibold text-primary underline"
                >
                  {brandConfig.contact.supportEmail}
                </a>
                . Alamat operasional:{' '}
                <span className="font-semibold text-foreground">
                  {brandConfig.businessInfo.operationalAddress}
                </span>
                .
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
