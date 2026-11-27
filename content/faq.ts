import { brandConfig } from '../config/brand.ts'
import type { BilingualText } from './pricing.ts'

export interface FaqItem {
  id: string
  category: 'offline_data' | 'pricing_billing' | 'license' | 'features_roadmap'
  question: BilingualText
  answer: BilingualText
}

// Landing FAQ: strictly 5 questions, closed by default, answers <= 2 lines (<= 24 words)
export const landingFaqItems: FaqItem[] = [
  {
    id: 'how_offline_works',
    category: 'offline_data',
    question: {
      id: 'Kalau WiFi mati total, apakah kasir tetap jalan?',
      en: 'If WiFi goes completely down, does the register keep working?',
    },
    answer: {
      id: 'Tetap jalan 100%. Transaksi, hitung kembalian, patungan, stok, dan shift disimpan langsung di memori HP atau laptop Anda.',
      en: 'Yes, 100%. Sales, change calculation, split bills, stock, and shifts save directly to your phone or laptop memory.',
    },
  },
  {
    id: 'who_owns_data',
    category: 'offline_data',
    question: {
      id: 'Data toko saya disimpan di mana?',
      en: 'Where is my store data stored?',
    },
    answer: {
      id: `Tersimpan lokal di perangkat Anda. Bisa diekspor ke file ${brandConfig.backupExtension} (USB) di semua paket, atau backup ke Google Drive pribadi di Pro.`,
      en: `Locally on your device. Export to a ${brandConfig.backupExtension} file (USB) on any plan, or auto-backup to your own Google Drive on Pro.`,
    },
  },
  {
    id: 'when_pro_expires',
    category: 'pricing_billing',
    question: {
      id: 'Kalau masa aktif Pro habis, apakah kasir dikunci?',
      en: 'If my Pro plan expires, does the register lock up?',
    },
    answer: {
      id: 'Saat Pro habis, akun kembali ke Free. Semua produk lama tetap bisa dijual.',
      en: 'When Pro expires, the account returns to Free. Existing products remain available to sell.',
    },
  },
  {
    id: 'what_is_frozen_license',
    category: 'license',
    question: {
      id: 'Apa arti Versi Beku pada paket Lisensi sekali bayar?',
      en: 'What does Frozen Version mean on the one-time License?',
    },
    answer: {
      id: 'Aktif selamanya di 1 perangkat tanpa tagihan bulanan. Mendapat patch keamanan 12 bulan, tanpa tambahan fitur baru di masa depan.',
      en: 'Active forever on 1 device with no monthly bills. Includes 12 months of critical bug patches, without future feature updates.',
    },
  },
  {
    id: 'qris_and_printer',
    category: 'features_roadmap',
    question: {
      id: 'Bagaimana dengan pembayaran QRIS dan cetak struk?',
      en: 'How do QRIS payments and receipt printing work?',
    },
    answer: {
      id: 'Mendukung tampilkan QRIS Statis toko (0% potongan) serta kirim struk WhatsApp/PDF/cetak sistem. Printer Bluetooth langsung berstatus Segera.',
      en: 'Displays your shop Static QRIS (0% fee) and shares receipts via WhatsApp/PDF/OS print. Direct Bluetooth thermal printing is Coming Soon.',
    },
  },
]

// Full FAQ for /harga#faq
export const faqItems: FaqItem[] = [
  ...landingFaqItems,
  {
    id: 'multi_branch_status',
    category: 'features_roadmap',
    question: {
      id: 'Apakah sudah mendukung multi-cabang dan multi-kasir?',
      en: 'Does it support multiple branches and multi-cashier accounts yet?',
    },
    answer: {
      id: 'Belum. Saat ini aplikasi dirancang untuk 1 perangkat kasir utama per toko. Fitur multi-kasir dan multi-cabang sedang dikembangkan untuk fase berikutnya.',
      en: 'Not yet. The app currently runs on 1 primary cashier device per store. Multi-cashier and multi-branch sync are in development for a future release.',
    },
  },
  {
    id: 'how_to_pay_and_cancel',
    category: 'pricing_billing',
    question: {
      id: 'Bagaimana cara bayar Pro dan bagaimana cara berhentinya?',
      en: 'How do I pay for Pro and how do I cancel?',
    },
    answer: {
      id: 'Semua paket Pro bersifat prabayar via QRIS/transfer (bukan auto-debit kartu). Untuk berhenti, cukup tidak memperpanjang saat periode habis.',
      en: 'All Pro plans are prepaid via QRIS or bank transfer (never auto-debit). To stop, simply do not renew when your period ends.',
    },
  },
  {
    id: 'data_security',
    category: 'offline_data',
    question: {
      id: 'Apakah data aman kalau HP atau laptop kasir rusak?',
      en: 'Is my data safe if my cashier phone or laptop breaks?',
    },
    answer: {
      id: `Aman selama Anda rutin mencadangkan file ${brandConfig.backupExtension} ke flashdisk/perangkat lain atau mengaktifkan backup otomatis Google Drive di paket Pro/Lisensi.`,
      en: `Yes, as long as you periodically export a ${brandConfig.backupExtension} backup file to USB or enable automatic Google Drive backup on Pro/License.`,
    },
  },
]

// Dedicated FAQ for /lisensi#faq
export const licenseFaqItems: FaqItem[] = [
  {
    id: 'license_internet_needed',
    category: 'license',
    question: {
      id: 'Apakah aktivasi Lisensi butuh koneksi internet di PC/laptop kasir?',
      en: 'Does License activation require an internet connection on the cashier PC/laptop?',
    },
    answer: {
      id: `Tidak perlu. Aplikasi menampilkan Kode Perangkat (contoh: ${brandConfig.license.deviceCodePrefix}-7F3A-9C12). Kirim kode itu lewat WhatsApp dari HP Anda, lalu ketik Kode Aktivasi balasan kami ke aplikasi. Verifikasi berjalan 100% offline.`,
      en: `No internet needed on the cashier machine. Send the displayed Device Code (e.g. ${brandConfig.license.deviceCodePrefix}-7F3A-9C12) via WhatsApp from your phone, then type our returned Activation Code into the app.`,
    },
  },
  {
    id: 'license_device_broken',
    category: 'license',
    question: {
      id: 'Bagaimana kalau PC atau laptop kasir saya rusak dan harus ganti unit baru?',
      en: 'What if my cashier PC or laptop breaks and I need to replace it?',
    },
    answer: {
      id: 'Kami mengizinkan pemindahan lisensi ke perangkat pengganti hingga 2 kali tanpa biaya tambahan apabila komputer lama Anda rusak.',
      en: 'We allow transferring your license to a replacement machine up to 2 times at no extra charge if your old computer breaks.',
    },
  },
  {
    id: 'license_extra_device',
    category: 'license',
    question: {
      id: 'Kalau toko punya 2 komputer kasir terpisah, apakah bayar 2 harga penuh?',
      en: 'If my store has 2 separate cashier computers, do I pay full price twice?',
    },
    answer: {
      id: 'Tidak. Lisensi pertama Rp599.000 (Early-Bird Rp449.000), dan perangkat tambahan di toko yang sama cukup Rp199.000 per perangkat (bekerja lokal mandiri).',
      en: 'No. The first license is Rp599,000 (Early-Bird Rp449,000), and extra devices in the same store are Rp199,000 per device (operating locally).',
    },
  },
  {
    id: 'license_refund_policy',
    category: 'license',
    question: {
      id: `Bagaimana syarat garansi uang kembali 14 hari pada ${brandConfig.brandName} Lisensi?`,
      en: `How does the 14-day money-back guarantee work for ${brandConfig.brandName} License?`,
    },
    answer: {
      id: 'Jika dalam 14 hari pertama aplikasi tidak berjalan baik di perangkat Anda, ajukan pengembalian dana penuh (100%) melalui WhatsApp resmi kami.',
      en: 'If within 14 days the app does not run properly on your device, request a 100% full refund via our official WhatsApp.',
    },
  },
]
