import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, AlertCircle } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { brandConfig } from '@/config/brand'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi (Privacy Policy)',
  description: `Kebijakan Privasi ${brandConfig.productName}: bagaimana data transaksi lokal, cadangan file ${brandConfig.backupExtension}, dan backup Google Drive pribadi Anda dikelola.`,
  alternates: {
    canonical: '/privacy',
  },
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <Link
          href="/"
          className="inline-flex min-h-10 items-center gap-2 text-xs font-bold text-primary hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>Kembali ke Beranda</span>
        </Link>

        <div className="mt-4 flex items-start gap-2.5 border-2 border-border-strong bg-secondary/70 p-4 text-xs text-muted-foreground">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          <span>
            Dokumen Kebijakan Privasi tahap Prototype Release ({brandConfig.legal.entityNamePlaceholder}). Detail pendaftaran badan usaha resmi dilengkapi sebelum penagihan komersial dibuka.
          </span>
        </div>

        <article className="receipt-surface mt-6 rounded-xl p-6 sm:p-8">
          <p className="font-tabular text-xs font-bold uppercase tracking-wider text-primary">
            KEBIJAKAN PRIVASI • DIPERBARUI {brandConfig.legal.lastUpdatedISO}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-foreground sm:text-3xl">
            Kebijakan Privasi {brandConfig.productName}
          </h1>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-base font-extrabold text-foreground">
                1. Prinsip Kepemilikan Data (Offline-First)
              </h2>
              <p className="mt-2">
                {brandConfig.productName} dirancang dengan arsitektur offline-first. Data produk, riwayat transaksi kasir, jurnal kas shift, dan pengeluaran operasional secara bawaan disimpan langsung di penyimpanan lokal perangkat Anda. Anda memegang kendali penuh untuk mengekspor data tersebut ke file cadangan lokal (<code>{brandConfig.backupExtension}</code>) kapan saja.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                2. Izin Akun Google & Cadangan Google Drive Pribadi
              </h2>
              <p className="mt-2">
                Apabila Anda memilih masuk dengan Google Sign-In dan mengaktifkan fitur Backup Google Drive (pada paket Pro atau Lisensi), aplikasi hanya menggunakan cakupan izin terbatas (<code>{brandConfig.storage.driveScope}</code>) untuk menyimpan file cadangan toko ke folder <code>{brandConfig.storage.driveFolderName}</code> di dalam akun Google Drive milik Anda sendiri. Kami tidak membaca file pribadi lain di Google Drive Anda.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                3. Penggunaan Fitur Asisten Bisnis (Tanya AI)
              </h2>
              <p className="mt-2">
                Saat Anda menekan tombol analisis atau bertanya pada fitur Tanya AI dalam kondisi online, ringkasan statistik toko yang relevan dikirim secara terenkripsi untuk menghasilkan jawaban analisis. Saat perangkat offline, fitur ini otomatis beralih ke ringkasan statistik lokal di perangkat Anda.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                4. Data Pendaftaran Daftar Tunggu (Waitlist Website)
              </h2>
              <p className="mt-2">
                Data yang Anda kirimkan melalui formulir daftar tunggu di website ({brandConfig.domain}), yaitu nama panggilan, nomor WhatsApp, jenis usaha, dan paket yang diminati, hanya digunakan oleh tim {brandConfig.productName} untuk menghubungi Anda terkait ketersediaan paket Pro, Lisensi, atau informasi rilis baru. Data ini tidak pernah dijual kepada pihak ketiga.
              </p>
            </section>

            <section>
              <h2 className="text-base font-extrabold text-foreground">
                5. Kontak Privasi & Penghapusan Data
              </h2>
              <p className="mt-2">
                Untuk pertanyaan privasi atau permintaan penghapusan data daftar tunggu/akun, hubungi kami melalui email{' '}
                <a
                  href={`mailto:${brandConfig.contact.supportEmail}`}
                  className="font-semibold text-primary underline"
                >
                  {brandConfig.contact.supportEmail}
                </a>{' '}
                atau WhatsApp resmi di{' '}
                <span className="font-tabular font-semibold text-foreground">
                  {brandConfig.contact.whatsappDisplay}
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
