import type { Metadata } from 'next'
import Link from 'next/link'
import { Download } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { brandConfig } from '@/config/brand'
import { pricingConfig, formatIDR, getProPeriodSummary } from '@/content/pricing'
import { BRAND_NAME } from '@/lib/site-config'
import { buildPageMetadata, buildSoftwareApplicationSchema } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Fitur Aplikasi Kasir Offline UMKM',
  description: `Fitur lengkap ${BRAND_NAME}: transaksi tanpa internet, scan barcode HP, Split Bill, shift kasir, stok, HPP, dan backup Google Drive. Coba gratis.`,
  path: '/fitur',
  keywords: [
    'fitur aplikasi kasir offline',
    'aplikasi kasir tanpa internet',
    'kasir dengan scan barcode',
    'aplikasi POS warung',
    'aplikasi kasir shift dan laba rugi',
  ],
})

const featureGroups = [
  {
    id: 'kasir-offline',
    question: 'Fitur kasir apa saja yang jalan 100% tanpa internet?',
    intro:
      'Semua pekerjaan utama di meja kasir tetap berjalan normal meski WiFi warung mati atau paket data habis. Data langsung tersimpan di memori perangkat.',
    items: [
      {
        name: 'Transaksi kasir lokal tanpa batas harian',
        detail:
          'Catat penjualan tunai (dengan kalkulator kembalian) dan QRIS Statis toko (verifikasi manual kasir, bebas potongan tambahan) tanpa batas jumlah transaksi per hari di semua paket.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Login offline (Cold-Start Offline Login)',
        detail:
          'Setelah akun terpasang, kasir tetap bisa membuka aplikasi dan mulai melayani pembeli meski internet sedang putus sejak pagi.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Simpan Pesanan / Open Bill (Hold Order)',
        detail:
          'Cocok untuk warkop dan warung makan: catat pesanan meja dulu, tambah item kalau pelanggan nambah kopi atau gorengan, lalu selesaikan bayar saat mereka pulang.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Patungan (Split Bill) 3 mode',
        detail:
          'Pisah satu tagihan meja dengan mode Bagi Rata (tersedia di Free) serta mode Pilih Per Item dan Nominal Kustom (Pro dan Lisensi), lengkap dengan struk per bagian.',
        tier: 'Free (Bagi Rata), Pro & Lisensi (3 mode)',
        status: 'Tersedia',
      },
    ],
  },
  {
    id: 'stok-barcode-grosir',
    question: 'Bagaimana cara kerja stok barang, scan barcode, dan harga grosir?',
    intro:
      'Untuk warung kelontong, toko sembako, dan usaha dengan banyak barang kemasan, pencatatan cepat dan stok rapi menentukan arus kas.',
    items: [
      {
        name: 'Scan barcode kamera HP dan scanner USB/Bluetooth HID',
        detail:
          'Pindai kode barang langsung dari kamera HP Android atau sambungkan barcode scanner fisik (USB OTG/Bluetooth HID) agar antrean lebih cepat.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Harga grosir bertingkat otomatis',
        detail:
          'Atur minimal jumlah beli (misalnya beli 5 pcs atau 1 lusin) agar harga satuan otomatis turun saat jumlah barang di keranjang memenuhi syarat.',
        tier: 'Free (1 tier), Pro & Lisensi (Multi-tier)',
        status: 'Tersedia',
      },
      {
        name: 'Buku besar mutasi stok, stock opname & peringatan stok menipis',
        detail:
          'Catat keluar-masuk barang beserta alasan selisih (rusak, kedaluwarsa, hilang, atau opname rutin) plus pengingat saat stok mencapai batas minimum.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Impor dan ekspor katalog Excel (.xlsx) hingga 5.000 produk',
        detail:
          'Pindahkan ribuan daftar barang warung sekaligus dari file spreadsheet tanpa ketik satu per satu.',
        tier: 'Pro, Lisensi',
        status: 'Tersedia',
      },
    ],
  },
  {
    id: 'shift-laporan-backup',
    question: 'Bagaimana tutup shift, laporan untung bersih, dan cadangan data?',
    intro:
      'Bukan cuma mencatat uang masuk, pemilik warung perlu tahu selisih kas laci dan laba bersih setelah dipotong modal dan belanja harian.',
    items: [
      {
        name: 'Buka/tutup shift kasir dan hitung selisih kas laci',
        detail:
          'Bandingkan kas awal, total penjualan tunai, dan pengeluaran kas kecil dengan uang fisik di laci saat ganti shift agar status langsung terlihat: pas, kurang, atau lebih.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Jurnal kas otomatis dan catat pengeluaran warung',
        detail:
          'Catat belanja harian seperti es batu, galon, gas, dan plastik. Pengeluaran otomatis memotong perhitungan Laba Bersih.',
        tier: 'Free, Pro, Lisensi',
        status: 'Tersedia',
      },
      {
        name: 'Laporan laba-rugi otomatis & ekspor PDF A4 / Excel',
        detail:
          'Lihat omzet, HPP, pengeluaran, refund, dan laba bersih di layar (30 hari terakhir di Free, tanpa batas di Pro dan Lisensi). Ekspor dokumen PDF A4 dan Excel tersedia di Pro & Lisensi.',
        tier: 'Free (30 hari), Pro & Lisensi (Penuh + Ekspor)',
        status: 'Tersedia',
      },
      {
        name: `Backup file lokal (${brandConfig.backupExtension}) & Google Drive pribadi`,
        detail: `Cadangkan seluruh data toko ke file lokal ${brandConfig.backupExtension} (bisa disimpan ke flashdisk/HP lain) di semua paket. Backup otomatis ke folder "${brandConfig.storage.driveFolderName}" di Google Drive milik sendiri (izin terbatas ${brandConfig.storage.driveScope}) tersedia di Pro dan Lisensi.`,
        tier: 'Lokal: Semua paket; Google Drive: Pro & Lisensi',
        status: 'Tersedia',
      },
    ],
  },
  {
    id: 'status-jujur',
    question: 'Fitur mana yang berjalan sebagian, pratinjau, atau segera hadir?',
    intro:
      'Kami menuliskan batas status setiap fitur sesuai kondisi kode aplikasi rilis v' +
      brandConfig.download.version +
      ' agar pemilik usaha bisa memilih dengan tenang.',
    items: [
      {
        name: 'Cetak struk 58mm/80mm & kirim struk digital WhatsApp',
        detail:
          'Pratinjau struk 58mm/80mm, kirim struk ke WhatsApp/PDF, dan cetak lewat dialog cetak sistem OS sudah aktif. Koneksi cetak langsung satu klik via raw socket Bluetooth ESC/POS sedang disiapkan menuju rilis LTS.',
        tier: 'Free (dengan footer aplikasi), Pro & Lisensi (struk bersih)',
        status: 'Sebagian',
      },
      {
        name: 'Kalkulator HPP (Harga Pokok Penjualan) & rekomendasi margin',
        detail:
          'Hitung modal bahan per porsi dan rekomendasi harga jual/grosir sudah bisa dipakai langsung ke produk. Penyimpanan daftar resep bahan baku permanen masuk rencana pengembangan berikutnya.',
        tier: 'Free (Dasar), Pro & Lisensi (Penuh)',
        status: 'Sebagian',
      },
      {
        name: 'Asisten Bisnis AI (Tanya AI)',
        detail:
          'Membaca ringkasan mingguan, jam ramai 30 hari, dan rekomendasi kulakan dari data toko dengan fallback statistik lokal saat offline. Pembelian paket Token AI saat ini berstatus Pratinjau selama rilis internal.',
        tier: 'Free (5 token awal), Pro (+10/bln), Eceran (Pratinjau)',
        status: 'Pratinjau',
      },
      {
        name: 'Multi-kasir, multi-cabang, QRIS Dinamis, & buku kasbon CRM',
        detail:
          'Belum tersedia di versi v' +
          brandConfig.download.version +
          '. Saat ini aplikasi dirancang untuk 1 perangkat kasir utama per toko dan masuk daftar pengembangan fase berikutnya.',
        tier: 'Roadmap',
        status: 'Segera Hadir',
      },
    ],
  },
]

export default function FiturPage() {
  const proYearly = getProPeriodSummary('yearly')
  const licensePrice = pricingConfig.tiers.license.earlyBird.enabled
    ? pricingConfig.tiers.license.earlyBird.priceIDR
    : pricingConfig.tiers.license.regularPriceIDR

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buildSoftwareApplicationSchema()} />
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Fitur', path: '/fitur' },
          ]}
        />

        {/* Header & Direct Answer */}
        <header className="border-b-2 border-border-strong pb-8">
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Fitur Aplikasi Kasir Offline {BRAND_NAME}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {BRAND_NAME} memberi warung, warkop, dan UMKM fitur kasir inti yang tetap berjalan
            tanpa internet: catat penjualan tanpa batas harian, scan barcode kamera HP atau scanner
            USB, Split Bill patungan, tutup shift kasir, stok barang, hingga laporan untung bersih
            dengan cadangan ke file lokal dan Google Drive pribadi.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/download"
              className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-extrabold"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Download APK Gratis (v{brandConfig.download.version})</span>
            </Link>
            <Link
              href="/harga"
              className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card px-5 py-2.5 text-sm font-extrabold text-foreground hover:bg-secondary"
            >
              Lihat perbandingan paket harga
            </Link>
          </div>
        </header>

        {/* Quotable GEO Definition Box */}
        <section
          aria-labelledby="apa-itu-akura-fitur"
          className="receipt-surface mt-8 p-6"
        >
          <h2
            id="apa-itu-akura-fitur"
            className="font-display text-xl font-extrabold text-foreground"
          >
            Apa itu {BRAND_NAME}?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-foreground sm:text-base">
            <strong>{BRAND_NAME}</strong> adalah aplikasi kasir (POS) Android offline-first untuk
            UMKM Indonesia. Aplikasi ini memproses transaksi, manajemen stok, shift kasir, dan
            laporan keuangan secara lokal tanpa koneksi internet, serta menyediakan paket Free{' '}
            {formatIDR(pricingConfig.tiers.free.priceIDR)} selamanya, Pro prabayar mulai{' '}
            {proYearly.formattedMonthlyEquivalent}/bulan, dan Lisensi sekali bayar{' '}
            {formatIDR(licensePrice)} untuk 1 perangkat.
          </p>
        </section>

        {/* Feature Groups */}
        <div className="mt-10 space-y-10">
          {featureGroups.map((group) => (
            <section key={group.id} id={group.id} aria-labelledby={`heading-${group.id}`}>
              <h2
                id={`heading-${group.id}`}
                className="font-display text-2xl font-extrabold tracking-tight text-foreground"
              >
                {group.question}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {group.intro}
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                {group.items.map((item) => (
                  <article key={item.name} className="receipt-surface flex flex-col justify-between p-5">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="font-display text-base font-extrabold text-foreground">
                          {item.name}
                        </h3>
                        <span className="shrink-0 border border-border-strong bg-secondary px-2 py-0.5 font-tabular text-[11px] font-extrabold text-foreground">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.detail}
                      </p>
                    </div>
                    <p className="receipt-perforation mt-4 pt-3 font-tabular text-xs font-bold text-foreground">
                      Paket: {item.tier}
                    </p>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Internal Links to Use-Cases & Comparison */}
        <section
          aria-labelledby="terkait-fitur"
          className="mt-12 border-t-2 border-dashed border-border-strong pt-8"
        >
          <h2 id="terkait-fitur" className="font-display text-xl font-extrabold text-foreground">
            Cocok dipakai untuk usaha apa saja?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Pelajari alur kasir dan pilihan paket yang paling sesuai dengan jenis usahamu:
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link
              href="/untuk/warung-kelontong"
              className="receipt-surface block p-4 transition-colors hover:bg-secondary"
            >
              <span className="font-display text-sm font-extrabold text-foreground">
                Warung Kelontong
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Barcode kamera/USB, harga grosir bertingkat, dan stok opname.
              </span>
            </Link>
            <Link
              href="/untuk/warkop"
              className="receipt-surface block p-4 transition-colors hover:bg-secondary"
            >
              <span className="font-display text-sm font-extrabold text-foreground">
                Warkop &amp; Kedai Kopi
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Open Bill meja, Split Bill patungan, dan hitung kas shift.
              </span>
            </Link>
            <Link
              href="/untuk/pedagang-kaki-lima"
              className="receipt-surface block p-4 transition-colors hover:bg-secondary"
            >
              <span className="font-display text-sm font-extrabold text-foreground">
                Pedagang Kaki Lima
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Ringan di HP Android tanpa kuota, catat modal belanja harian.
              </span>
            </Link>
            <Link
              href="/untuk/mahasiswa-wirausaha"
              className="receipt-surface block p-4 transition-colors hover:bg-secondary"
            >
              <span className="font-display text-sm font-extrabold text-foreground">
                Mahasiswa Wirausaha
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                Mulai Rp0 untuk booth bazar, PO kampus, dan rekap tim.
              </span>
            </Link>
          </div>

          <div className="mt-6 flex flex-wrap gap-4 text-sm font-extrabold">
            <Link href="/bandingkan" className="text-primary underline underline-offset-4">
              Bandingkan kasir offline vs online
            </Link>
            <Link href="/faq" className="text-primary underline underline-offset-4">
              Baca tanya jawab lengkap (FAQ)
            </Link>
            <Link href="/lisensi" className="text-primary underline underline-offset-4">
              Pelajari Lisensi Sekali Bayar
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
