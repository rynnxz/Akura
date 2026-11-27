import type { BilingualText } from './pricing.ts'

export interface ChangelogRelease {
  version: string
  buildNumber: number
  releaseDateISO: string
  releaseDateLabel: BilingualText
  stageLabel: BilingualText
  summary: BilingualText
  sections: Array<{
    id: string
    title: BilingualText
    items: BilingualText[]
  }>
  knownLimitations: BilingualText[]
}

export const changelogReleases: ChangelogRelease[] = [
  {
    version: '1.0.14',
    buildNumber: 14,
    releaseDateISO: '2026-07-25',
    releaseDateLabel: {
      id: '25 Juli 2026',
      en: 'July 25, 2026',
    },
    stageLabel: {
      id: 'Rilis Prototype Awal (Android APK)',
      en: 'Early Prototype Release (Android APK)',
    },
    summary: {
      id: 'Pembaruan v1.0.14 berfokus pada perlindungan akses data toko, penyelarasan status paket Gratis tanpa batas waktu untuk operasional dasar, serta peningkatan stabilitas pengiriman laporan kendala dari dalam aplikasi.',
      en: 'Release v1.0.14 focuses on protecting store data access, aligning the Free plan as a non-expiring tier for core operations, and improving in-app issue reporting stability.',
    },
    sections: [
      {
        id: 'what_changed_for_merchants',
        title: {
          id: 'Apa yang Berubah untuk Pemilik Toko',
          en: 'What Changed for Store Owners',
        },
        items: [
          {
            id: 'Penyelarasan Paket Gratis (Free): Paket Gratis ditegaskan tanpa masa kedaluwarsa untuk pencatatan transaksi kasir offline dasar, sementara paket Pro ditampilkan sebagai pratinjau selama sistem pembayaran sedang disiapkan.',
            en: 'Free Plan Alignment: The Free plan is set with no expiration date for core offline cashier transactions, while the Pro tier is displayed as a preview while payment channels are finalized.',
          },
          {
            id: 'Tetap Berjalan Tanpa Sinyal (Offline-First): Transaksi kasir, pencatatan stok, dan jurnal kas tetap tersimpan di perangkat lokal meskipun koneksi internet terputus.',
            en: 'Reliable Offline-First Operation: Cashier checkout, inventory logs, and cash journals continue saving locally on your device even when the internet connection drops.',
          },
          {
            id: 'Pemeriksaan Pembaruan Versi Lebih Akurat: Aplikasi kini memeriksa informasi rilis terbaru secara otomatis saat terhubung ke internet agar Anda tahu jika ada perbaikan baru.',
            en: 'Accurate Version Update Checks: The app now checks the latest release metadata automatically when online so you know when an update is available.',
          },
        ],
      },
      {
        id: 'security_and_privacy',
        title: {
          id: 'Perlindungan Data & Privasi Akun',
          en: 'Data Protection & Account Privacy',
        },
        items: [
          {
            id: 'Isolasi Data Antar-Toko: Aturan akses database memastikan data produk, riwayat transaksi, dan laporan toko hanya dapat diakses oleh akun pemilik toko yang sah.',
            en: 'Strict Store Data Isolation: Database access rules ensure product catalogs, transaction histories, and store reports can only be read or modified by the verified store owner account.',
          },
          {
            id: 'Formulir Laporan Kendala (Bug Report) Lebih Aman: Pengiriman laporan kendala dari dalam aplikasi telah dirampingkan agar hanya mengirim informasi teknis yang relevan tanpa menyertakan kolom data pribadi yang tidak perlu.',
            en: 'Cleaner In-App Bug Reporting: In-app issue reports now strip unnecessary personal fields and use server-verified timestamps for reliable support tracking.',
          },
          {
            id: 'Koneksi Jaringan Terenkripsi: Aplikasi Android hanya mengizinkan komunikasi data melalui sambungan terenkripsi (HTTPS) saat terhubung ke server.',
            en: 'Encrypted Network Connections: The Android app strictly enforces encrypted (HTTPS) communication whenever connecting to remote servers.',
          },
        ],
      },
      {
        id: 'package_and_size',
        title: {
          id: 'Perbaikan Paket Instalasi Android',
          en: 'Android Installation Package Improvements',
        },
        items: [
          {
            id: 'Pemadatan Ukuran APK: Konfigurasi build rilis mengoptimalkan ukuran aplikasi agar lebih ringan dipasang pada HP Android kelas entry.',
            en: 'Optimized APK Footprint: Release build optimizations shrink unused resources so the app installs cleanly on entry-level Android phones.',
          },
        ],
      },
    ],
    knownLimitations: [
      {
        id: 'Status saat ini adalah rilis prototype: pembayaran otomatis untuk upgrade Pro dan aktivasi mandiri Lisensi masih dalam tahap persiapan (saat ini melalui daftar tunggu/waitlist).',
        en: 'Current status is a prototype release: automated self-serve checkout for Pro upgrades and License activation are still in preparation (currently handled via waitlist).',
      },
      {
        id: 'Fitur multi-kasir dan sinkronisasi multi-cabang belum tersedia pada versi ini.',
        en: 'Multi-cashier accounts and multi-branch synchronization are not yet available in this version.',
      },
    ],
  },
]
