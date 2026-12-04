import Link from 'next/link'
import { brandConfig } from '@/config/brand'
import { pricingConfig, getProPeriodSummary, formatIDR } from '@/content/pricing'
import { BRAND_NAME } from '@/lib/site-config'

/**
 * Server Component ringkas berisi definisi langsung ("Apa itu AKURA POS?")
 * dan fakta konkret terverifikasi agar mudah dipahami manusia dan dikutip mesin AI (GEO).
 */
export function AboutAkuraStrip() {
  const proYearly = getProPeriodSummary('yearly')
  const licensePrice = pricingConfig.tiers.license.earlyBird.enabled
    ? pricingConfig.tiers.license.earlyBird.priceIDR
    : pricingConfig.tiers.license.regularPriceIDR

  return (
    <section
      id="tentang"
      aria-labelledby="about-akura-heading"
      className="border-b-2 border-border-strong bg-secondary/40 py-10 sm:py-14"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="receipt-surface p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="about-akura-heading"
                className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                Apa itu {BRAND_NAME}?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
                <strong>{BRAND_NAME}</strong> adalah aplikasi kasir (POS) offline-first buatan{' '}
                <strong>{brandConfig.creator.name}</strong> di {brandConfig.creator.location} untuk
                UMKM Indonesia, seperti warung kelontong, warkop, kedai kopi kecil, pedagang kaki
                lima, dan usaha mahasiswa. Seluruh transaksi kasir, Open Bill (Simpan Pesanan), stok
                barang, scan barcode, shift kas, dan laporan laba-rugi disimpan langsung di perangkat
                tanpa bergantung pada koneksi internet atau server cloud, lalu bisa dicadangkan ke
                file lokal{' '}
                <code className="font-tabular font-bold">{brandConfig.backupExtension}</code> atau
                Google Drive milik pemilik toko sendiri.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                Fokus rilis v{brandConfig.download.version}: kasir 1 perangkat utama per toko dengan
                paket Free (Rp0), Pro Prabayar, dan Lisensi Sekali Bayar (tanpa paket Enterprise).
                Fitur multi-cabang dan multi-staf belum tersedia saat ini dan masuk tahap
                pengembangan berikutnya.
              </p>

              <div className="mt-5 flex flex-wrap gap-3 text-xs font-extrabold">
                <Link
                  href="/fitur"
                  className="inline-flex min-h-10 items-center border-2 border-border-strong bg-card px-3.5 py-2 text-foreground transition-colors hover:bg-secondary"
                >
                  Lihat semua fitur
                </Link>
                <Link
                  href="/bandingkan"
                  className="inline-flex min-h-10 items-center border-2 border-border-strong bg-card px-3.5 py-2 text-foreground transition-colors hover:bg-secondary"
                >
                  Bandingkan kasir offline vs online
                </Link>
                <Link
                  href="/download"
                  className="inline-flex min-h-10 items-center border-2 border-border-strong bg-card px-3.5 py-2 text-foreground transition-colors hover:bg-secondary"
                >
                  Detail unduh APK Android
                </Link>
                <Link
                  href="/blog"
                  className="inline-flex min-h-10 items-center border-2 border-border-strong bg-card px-3.5 py-2 text-foreground transition-colors hover:bg-secondary"
                >
                  Baca panduan UMKM
                </Link>
              </div>
            </div>

            <dl className="grid grid-cols-1 gap-3 border-t-2 border-dashed border-border-strong pt-5 text-xs sm:grid-cols-2 lg:col-span-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-6">
              <div>
                <dt className="font-tabular font-bold uppercase text-muted-foreground">
                  Platform saat ini
                </dt>
                <dd className="mt-0.5 font-semibold text-foreground">
                  {brandConfig.download.minAndroidVersion} (APK v{brandConfig.download.version}).
                  Play Store segera hadir; Windows lewat daftar tunggu.
                </dd>
              </div>
              <div>
                <dt className="font-tabular font-bold uppercase text-muted-foreground">
                  Cara kerja &amp; backup
                </dt>
                <dd className="mt-0.5 font-semibold text-foreground">
                  100% transaksi offline lokal. Backup file {brandConfig.backupExtension} (USB) di
                  semua paket, Google Drive pribadi di Pro &amp; Lisensi.
                </dd>
              </div>
              <div>
                <dt className="font-tabular font-bold uppercase text-muted-foreground">
                  Pilihan paket
                </dt>
                <dd className="mt-0.5 font-semibold text-foreground">
                  Free {formatIDR(pricingConfig.tiers.free.priceIDR)} selamanya (maks 30 produk),
                  Pro mulai {proYearly.formattedMonthlyEquivalent}/bln, Lisensi sekali bayar{' '}
                  {formatIDR(licensePrice)}.
                </dd>
              </div>
              <div>
                <dt className="font-tabular font-bold uppercase text-muted-foreground">
                  Struk, barcode &amp; AI
                </dt>
                <dd className="mt-0.5 font-semibold text-foreground">
                  Barcode kamera HP &amp; USB/Bluetooth HID, struk WhatsApp/PDF/cetak OS (Bluetooth
                  langsung segera hadir), dan Tanya AI (pratinjau token).
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
