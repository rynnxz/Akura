import { brandConfig } from '../config/brand.ts'

export type PackageStatus = 'available' | 'preview' | 'waitlist'
export type ProPeriodId = 'monthly' | 'sixMonths' | 'yearly'
export type LocaleCode = 'id' | 'en'

export interface BilingualText {
  id: string
  en: string
}

export interface ProPeriodConfig {
  id: ProPeriodId
  months: number
  priceIDR: number
  label: BilingualText
  shortLabel: BilingualText
  billingNote: BilingualText
}

export interface AiTokenPackage {
  id: string
  tokens: number
  priceIDR: number
  popular?: boolean
  usageNote: BilingualText
}

export interface ComparisonRow {
  id: string
  feature: BilingualText
  free: BilingualText
  pro: BilingualText
  license: BilingualText
  freeAvailable: boolean | 'partial'
  proAvailable: boolean | 'partial'
  licenseAvailable: boolean | 'partial'
  highlightLimitation?: 'license' | 'free'
}

export interface PricingConfig {
  currency: 'IDR'
  taxNote: BilingualText
  directPurchaseNote: BilingualText
  playStoreNote: BilingualText
  roadmapBusinessNote: BilingualText
  tiers: {
    free: {
      id: 'free'
      status: PackageStatus
      priceIDR: 0
      maxProducts: number
      reportHistoryDays: number
      welcomeAiTokens: number
      name: BilingualText
      subtitle: BilingualText
      targetAudience: BilingualText
      highlights: BilingualText[]
      limitations: BilingualText[]
    }
    pro: {
      id: 'pro'
      status: PackageStatus
      trialDays: number
      gracePeriodDays: number
      monthlyAiTokens: number
      highlightedPeriod: ProPeriodId
      name: BilingualText
      subtitle: BilingualText
      targetAudience: BilingualText
      periods: Record<ProPeriodId, ProPeriodConfig>
      highlights: BilingualText[]
    }
    license: {
      id: 'license'
      status: PackageStatus
      regularPriceIDR: number
      extraDevicePriceIDR: number
      criticalPatchMonths: number
      supportDays: number
      moneyBackGuaranteeDays: number
      earlyBird: {
        enabled: boolean
        priceIDR: number
        quotaTotal: number
        durationDays: number
        badgeText: BilingualText
      }
      name: BilingualText
      subtitle: BilingualText
      corePromise: BilingualText
      targetAudience: BilingualText
      getsList: BilingualText[]
      doesNotGetList: BilingualText[]
    }
  }
  aiToken: {
    id: 'ai_token'
    status: PackageStatus
    name: BilingualText
    subtitle: BilingualText
    freeWelcomeTokens: number
    proMonthlyTokens: number
    packages: AiTokenPackage[]
    capabilities: Array<{
      title: BilingualText
      costTokens: number
      description: BilingualText
    }>
  }
  trustGuarantees: Array<{
    id: string
    title: BilingualText
    description: BilingualText
  }>
  comparisonMatrix: ComparisonRow[]
}

export function calculateMonthlyEquivalent(totalIDR: number, months: number): number {
  if (months <= 0) {
    throw new Error('months must be positive')
  }
  return Math.round(totalIDR / months)
}

export function calculateSavingsPercentage(
  baseMonthlyIDR: number,
  totalIDR: number,
  months: number
): number {
  if (months <= 1 || baseMonthlyIDR <= 0) {
    return 0
  }
  const fullCost = baseMonthlyIDR * months
  if (totalIDR >= fullCost) {
    return 0
  }
  return Math.round(((fullCost - totalIDR) / fullCost) * 100)
}

export function formatIDR(amountIDR: number): string {
  const rounded = Math.round(amountIDR)
  const isNegative = rounded < 0
  const digits = Math.abs(rounded).toString()
  const formatted = digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${isNegative ? '-' : ''}Rp${formatted}`
}

export const pricingConfig: PricingConfig = {
  currency: 'IDR',
  taxNote: {
    id: 'Harga bersih tanpa tambahan pajak.',
    en: 'Net prices with no additional tax.',
  },
  directPurchaseNote: {
    id: 'Pembelian langsung ke tim kami (via web/WhatsApp dengan QRIS atau transfer) tidak dikenakan biaya layanan tambahan.',
    en: 'Direct purchases through our team (via web/WhatsApp using QRIS or bank transfer) carry zero extra service or gateway fees.',
  },
  playStoreNote: {
    id: 'Versi Google Play Store sedang disiapkan (Segera Hadir). Saat ini instalasi resmi tersedia melalui file APK langsung.',
    en: 'Google Play Store release is currently in preparation (Coming Soon). Official installation is available now via direct APK.',
  },
  roadmapBusinessNote: {
    id: 'Catatan Roadmap: Fitur multi-kasir dan sinkronisasi multi-cabang sedang dikembangkan untuk fase berikutnya dan belum dijual saat ini.',
    en: 'Roadmap Note: Multi-cashier and multi-branch sync features are under development for a future phase and are not sold yet.',
  },
  tiers: {
    free: {
      id: 'free',
      status: 'available',
      priceIDR: 0,
      maxProducts: 30,
      reportHistoryDays: 30,
      welcomeAiTokens: 5,
      name: {
        id: 'Free (Gratis)',
        en: 'Free',
      },
      subtitle: {
        id: 'Tanpa kedaluwarsa, transaksi kasir offline tanpa batas harian.',
        en: 'Never expires, unlimited daily offline cashier transactions.',
      },
      targetAudience: {
        id: 'Cocok untuk usaha mikro pemula dengan menu <= 30 produk yang ingin mencoba keandalan kasir offline.',
        en: 'Ideal for micro businesses with <= 30 products looking to test reliable offline checkout.',
      },
      highlights: [
        {
          id: 'Transaksi kasir lokal (offline) tanpa batas jumlah transaksi',
          en: 'Unlimited local (offline) cashier transactions',
        },
        {
          id: 'Maksimal 30 produk aktif di katalog',
          en: 'Up to 30 active products in catalog',
        },
        {
          id: 'Buka/Tutup Shift, hitung selisih kas laci, dan catat pengeluaran',
          en: 'Open/Close Shift, cash drawer discrepancy check, and expense tracking',
        },
        {
          id: 'Split Bill mode Bagi Rata & 1 tier Harga Grosir',
          en: 'Equal-share Split Bill & 1 Wholesale Price tier',
        },
        {
          id: 'Riwayat laporan 30 hari terakhir di layar',
          en: '30-day on-screen report history & basic COGS (HPP) calculator',
        },
        {
          id: `Backup lokal ke file (${brandConfig.backupExtension} / USB) selalu aktif + 5 Token AI awal`,
          en: `Local file backup (${brandConfig.backupExtension} / USB) always active + 5 welcome AI Tokens`,
        },
      ],
      limitations: [
        {
          id: 'Struk menyertakan baris footer branding aplikasi',
          en: 'Receipts include a small app branding footer line',
        },
        {
          id: 'Belum termasuk impor/ekspor Excel, ekspor PDF Laba-Rugi, dan backup Google Drive otomatis',
          en: 'Does not include Excel import/export, P&L PDF export, or automatic Google Drive backup',
        },
      ],
    },
    pro: {
      id: 'pro',
      status: 'preview',
      trialDays: 0,
      gracePeriodDays: 0,
      monthlyAiTokens: 10,
      highlightedPeriod: 'yearly',
      name: {
        id: 'Pro',
        en: 'Pro',
      },
      subtitle: {
        id: 'Kasir lengkap + laporan laba-rugi PDF/Excel + backup Google Drive pribadi + 10 Token AI/bulan.',
        en: 'Full POS + PDF/Excel P&L reports + personal Google Drive backup + 10 AI Tokens/month.',
      },
      targetAudience: {
        id: 'Cocok untuk warkop ramai, kedai kopi independen, dan rumah makan yang butuh laporan penuh & backup rutin.',
        en: 'Built for busy warkops, independent coffee shops, and eateries needing full reports & routine cloud backup.',
      },
      periods: {
        monthly: {
          id: 'monthly',
          months: 1,
          priceIDR: 49000,
          label: { id: '30 hari', en: '30 days' },
          shortLabel: { id: '30 hari', en: '30 days' },
          billingNote: {
            id: 'Sekali bayar untuk 30 hari aktif',
            en: 'One upfront payment for 30 active days',
          },
        },
        sixMonths: {
          id: 'sixMonths',
          months: 6,
          priceIDR: 249000,
          label: { id: '180 hari', en: '180 days' },
          shortLabel: { id: '180 hari', en: '180 days' },
          billingNote: {
            id: 'Sekali bayar untuk 180 hari aktif',
            en: 'One upfront payment for 180 active days',
          },
        },
        yearly: {
          id: 'yearly',
          months: 12,
          priceIDR: 450000,
          label: { id: '365 hari', en: '365 days' },
          shortLabel: { id: '365 hari', en: '365 days' },
          billingNote: {
            id: 'Sekali bayar untuk 365 hari aktif',
            en: 'One upfront payment for 365 active days',
          },
        },
      },
      highlights: [
        {
          id: 'Produk tanpa batas (praktis hingga 5.000 SKU)',
          en: 'Unlimited products (practically tested up to 5,000 SKUs)',
        },
        {
          id: 'Split Bill lengkap 3 mode: Bagi Rata, Pilih Per Item, dan Nominal Kustom',
          en: 'All 3 Split Bill modes: Equal Split, By Item, and Custom Amount',
        },
        {
          id: 'Harga Grosir Bertingkat (Multi-tier otomatis saat qty mencapai batas)',
          en: 'Multi-tier automatic Wholesale Pricing by quantity',
        },
        {
          id: 'Impor & Ekspor katalog Excel (.xlsx) hingga 5.000 produk',
          en: 'Excel (.xlsx) catalog Import & Export up to 5,000 products',
        },
        {
          id: 'Riwayat laporan tanpa batas + Ekspor Laba-Rugi ke PDF A4 & Excel',
          en: 'Unlimited report history + Profit & Loss export to A4 PDF & Excel',
        },
        {
          id: 'Kalkulator HPP penuh + Backup otomatis ke Google Drive milik sendiri',
          en: 'Full COGS (HPP) calculator + Auto-backup to your own Google Drive',
        },
        {
          id: 'Struk bersih dengan nama toko Anda tanpa footer promosi aplikasi',
          en: 'Clean receipts with your shop name and no app branding footer',
        },
        {
          id: 'Termasuk +10 Token AI setiap bulan, update fitur baru, & dukungan WhatsApp prioritas',
          en: 'Includes +10 AI Tokens every month, all new feature updates, & priority WhatsApp support',
        },
      ],
    },
    license: {
      id: 'license',
      status: 'waitlist',
      regularPriceIDR: 599000,
      extraDevicePriceIDR: 199000,
      criticalPatchMonths: 12,
      supportDays: 90,
      moneyBackGuaranteeDays: 14,
      earlyBird: {
        enabled: true,
        priceIDR: 449000,
        quotaTotal: 100,
        durationDays: 30,
        badgeText: {
          id: 'Early-Bird Rp449.000 (Kuota 100 Toko, 30 Hari)',
          en: 'Early-Bird Rp449,000 (100 Shops Quota, 30 Days)',
        },
      },
      name: {
        id: 'Lisensi (Sekali Bayar)',
        en: 'Perpetual License (Pay Once)',
      },
      subtitle: {
        id: 'Beli putus untuk 1 perangkat (PC/laptop lama atau Android offline).',
        en: 'One-time purchase for 1 device (older PC/laptop or offline Android).',
      },
      corePromise: {
        id: 'Bayar sekali, pakai selamanya, tanpa internet. Tanpa fitur baru; patch kritis 12 bulan.',
        en: 'Pay once, use forever, no internet required. No new feature updates; 12 months of critical patches.',
      },
      targetAudience: {
        id: 'Khusus untuk toko grosir/kelontong atau kasir dengan PC/laptop lama tanpa koneksi internet yang tidak ingin langganan bulanan.',
        en: 'Designed for wholesale/grocery shops or counters running older offline PCs/laptops that prefer a one-time buyout over subscriptions.',
      },
      getsList: [
        {
          id: 'Semua fitur kasir lokal Pro aktif selamanya di 1 perangkat (produk tanpa batas, Split Bill 3 mode, grosir multi-tier, Excel, laporan PDF, HPP, shift)',
          en: 'All local Pro cashier features active forever on 1 device (unlimited products, 3-mode Split Bill, multi-tier wholesale, Excel, PDF reports, COGS, shifts)',
        },
        {
          id: `Aktivasi 100% offline dengan Kode Perangkat (${brandConfig.license.deviceCodePrefix}-XXXX-XXXX) & Kode Aktivasi tanpa ping server`,
          en: `100% offline activation using Device Code (${brandConfig.license.deviceCodePrefix}-XXXX-XXXX) & signed Activation Code with zero server pings`,
        },
        {
          id: `Backup lokal (${brandConfig.backupExtension} via USB) selalu aktif + backup Google Drive saat sesekali online`,
          en: `Local file backup (${brandConfig.backupExtension} via USB) always active + Google Drive backup whenever occasionally online`,
        },
        {
          id: 'Struk bersih tanpa footer promosi (mencantumkan "Lisensi Resmi: Nama Toko") + bisa beli Token AI eceran saat online',
          en: 'Clean receipts without app footer (shows "Lisensi Resmi: Shop Name") + option to buy retail AI Tokens when online',
        },
        {
          id: 'Patch bug data/keamanan kritis selama 12 bulan, dukungan WhatsApp 90 hari, & garansi uang kembali 14 hari',
          en: '12 months of critical data/security bug patches, 90 days of WhatsApp support, & 14-day money-back guarantee',
        },
      ],
      doesNotGetList: [
        {
          id: 'TIDAK mendapat pembaruan fitur baru setelah versi rilis LTS yang dibeli (Versi Beku)',
          en: 'NO new feature updates after the purchased LTS release version (Frozen Version)',
        },
        {
          id: 'TIDAK mendapat jatah 10 Token AI gratis bulanan (Token AI dibeli eceran sesuai kebutuhan)',
          en: 'NO free monthly AI Tokens (AI Tokens can be purchased à la carte as needed)',
        },
        {
          id: 'TIDAK termasuk sinkronisasi cloud multi-perangkat (berlaku untuk 1 perangkat; perangkat tambahan Rp199.000/perangkat)',
          en: 'NO multi-device cloud synchronization (valid for 1 device; additional devices cost Rp199,000/device)',
        },
      ],
    },
  },
  aiToken: {
    id: 'ai_token',
    status: 'preview',
    name: {
      id: 'Token AI (Add-on Sesuai Kebutuhan)',
      en: 'AI Tokens (Pay-As-You-Go Add-on)',
    },
    subtitle: {
      id: 'Beli seperlunya tanpa langganan. Token aktif 12 bulan sejak pembelian terakhir dan bisa dipakai di paket Free, Pro, maupun Lisensi saat perangkat terhubung ke internet.',
      en: 'Buy only what you need with no subscription. Tokens stay active for 12 months from your last purchase and work across Free, Pro, and License plans when online.',
    },
    freeWelcomeTokens: 5,
    proMonthlyTokens: 10,
    packages: [
      {
        id: 'token_20',
        tokens: 20,
        priceIDR: 15000,
        usageNote: {
          id: 'Rp750 / token. Pas untuk coba analisis mingguan.',
          en: 'Rp750 / token. Great for occasional weekly analysis.',
        },
      },
      {
        id: 'token_50',
        tokens: 50,
        priceIDR: 29000,
        popular: true,
        usageNote: {
          id: 'Rp580 / token. Pilihan paling pas untuk evaluasi rutin bulanan.',
          en: 'Rp580 / token. Best fit for regular monthly store evaluations.',
        },
      },
      {
        id: 'token_120',
        tokens: 120,
        priceIDR: 59000,
        usageNote: {
          id: '±Rp492 / token. Paket hemat untuk kedai kopi yang aktif memakai Tanya AI.',
          en: '~Rp492 / token. Bulk pack for coffee shops actively using Ask AI.',
        },
      },
    ],
    capabilities: [
      {
        title: {
          id: 'Ringkasan Performa Mingguan',
          en: 'Weekly Performance Summary',
        },
        costTokens: 1,
        description: {
          id: 'Merangkum omzet, laba bersih, dan perbandingan minggu ini vs minggu lalu dari data transaksi nyata tokomu.',
          en: 'Summarizes revenue, net profit, and week-over-week comparison directly from your actual store transactions.',
        },
      },
      {
        title: {
          id: 'Analisis Tren Penjualan & Jam Ramai 30 Hari',
          en: '30-Day Sales Trend & Peak Hours Analysis',
        },
        costTokens: 2,
        description: {
          id: 'Membaca pola jam sibuk warung dan menu yang paling menghasilkan margin bersih tertinggi.',
          en: 'Identifies peak shop hours and which menu items generate the highest net margin.',
        },
      },
      {
        title: {
          id: 'Rekomendasi Stok Kulakan & Barang Menipis',
          en: 'Restock & Low-Inventory Recommendations',
        },
        costTokens: 1,
        description: {
          id: 'Menganalisis mutasi stok keluar agar belanja bahan baku berikutnya tidak kelebihan atau kehabisan.',
          en: 'Analyzes outbound stock movements so your next inventory purchase neither overstocks nor runs dry.',
        },
      },
      {
        title: {
          id: 'Tanya Jawab Bebas Data Toko + Fallback Lokal',
          en: 'Custom Store Data Q&A + Local Offline Fallback',
        },
        costTokens: 1,
        description: {
          id: 'Tanyakan pertanyaan spesifik soal pengeluaran atau produk. Saat internet mati, aplikasi tetap menyediakan ringkasan statistik lokal tanpa memotong token.',
          en: 'Ask specific questions about expenses or items. When offline, the app still provides local statistical summaries without deducting tokens.',
        },
      },
    ],
  },
  trustGuarantees: [
    {
      id: 'prepaid',
      title: {
        id: '100% Prabayar, Bukan Auto-Debit',
        en: '100% Prepaid, Never Auto-Debited',
      },
      description: {
        id: 'Kami tidak pernah meminta kartu kredit atau memotong saldo otomatis. Pembelian dan perubahan paket belum dibuka selama rilis internal.',
        en: 'We never ask for a credit card or auto-charge your account. Purchases and plan changes are closed during the internal release.',
      },
    },
    {
      id: 'grace_downgrade',
      title: {
        id: 'Saat Pro berakhir',
        en: 'When Pro expires',
      },
      description: {
        id: 'Saat masa aktif Pro habis, aplikasi kembali ke aturan Free: produk di atas 30 tidak dihapus dan tetap bisa dijual di kasir.',
        en: 'When Pro expires, the app returns to Free rules: products above 30 are never deleted and remain sellable at the register.',
      },
    },
    {
      id: 'data_ownership',
      title: {
        id: `Data Milik Anda Sendiri (${brandConfig.backupExtension} & Google Drive)`,
        en: `Your Data Stays Yours (${brandConfig.backupExtension} & Google Drive)`,
      },
      description: {
        id: `Semua paket (termasuk Free) bisa mencadangkan data ke file lokal ${brandConfig.backupExtension} via USB kapan saja. Pelanggan Pro & Lisensi juga bisa backup ke Google Drive pribadi.`,
        en: `Every plan (including Free) can back up data to a local ${brandConfig.backupExtension} file via USB anytime. Pro & License users can also back up to their own Google Drive.`,
      },
    },
    {
      id: 'trial_and_guarantee',
      title: {
        id: 'Lisensi aktif',
        en: 'Active license',
      },
      description: {
        id: `Lisensi yang sudah aktif tetap berlaku. Pilihan pindah paket dikunci selama lisensi aktif.`,
        en: `Existing licenses remain valid. Switching plans is disabled while a license is active.`,
      },
    },
  ],
  comparisonMatrix: [
    {
      id: 'offline_tx',
      feature: { id: 'Transaksi kasir offline', en: 'Offline cashier transactions' },
      free: { id: 'Tanpa batas', en: 'Unlimited' },
      pro: { id: 'Tanpa batas', en: 'Unlimited' },
      license: { id: 'Tanpa batas', en: 'Unlimited' },
      freeAvailable: true,
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'products',
      feature: { id: 'Jumlah produk aktif', en: 'Active products' },
      free: { id: 'Maks. 30 produk', en: 'Max 30 products' },
      pro: { id: 'Tanpa batas (5.000 SKU)', en: 'Unlimited (5,000 SKUs)' },
      license: { id: 'Tanpa batas (5.000 SKU)', en: 'Unlimited (5,000 SKUs)' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: true,
      highlightLimitation: 'free',
    },
    {
      id: 'split_bill',
      feature: { id: 'Patungan (Split Bill)', en: 'Split Bill' },
      free: { id: 'Bagi Rata saja', en: 'Equal Split only' },
      pro: { id: '3 mode (Rata, Item, Nominal)', en: '3 modes (Equal, Item, Custom)' },
      license: { id: '3 mode (Rata, Item, Nominal)', en: '3 modes (Equal, Item, Custom)' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'wholesale',
      feature: { id: 'Harga grosir bertingkat', en: 'Tiered wholesale pricing' },
      free: { id: '1 tier grosir', en: '1 wholesale tier' },
      pro: { id: 'Multi-tier otomatis', en: 'Multi-tier automatic' },
      license: { id: 'Multi-tier otomatis', en: 'Multi-tier automatic' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'excel',
      feature: { id: 'Impor / ekspor katalog Excel', en: 'Excel catalog import / export' },
      free: { id: 'Tidak termasuk', en: 'Not included' },
      pro: { id: 'Ya (hingga 5.000 produk)', en: 'Yes (up to 5,000 products)' },
      license: { id: 'Ya (hingga 5.000 produk)', en: 'Yes (up to 5,000 products)' },
      freeAvailable: false,
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'report_history',
      feature: { id: 'Riwayat laporan di layar', en: 'On-screen report history' },
      free: { id: '30 hari terakhir', en: 'Last 30 days' },
      pro: { id: 'Tanpa batas', en: 'Unlimited' },
      license: { id: 'Tanpa batas', en: 'Unlimited' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'report_export',
      feature: { id: 'Ekspor Laba-Rugi PDF / Excel', en: 'P&L Report PDF / Excel export' },
      free: { id: 'Tidak termasuk', en: 'Not included' },
      pro: { id: 'Ya (PDF A4, Excel, CSV)', en: 'Yes (A4 PDF, Excel, CSV)' },
      license: { id: 'Ya (PDF A4, Excel, CSV)', en: 'Yes (A4 PDF, Excel, CSV)' },
      freeAvailable: false,
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'hpp',
      feature: { id: 'Kalkulator HPP & Margin', en: 'COGS (HPP) & Margin Calculator' },
      free: { id: 'Dasar (hitung cepat)', en: 'Basic (quick estimate)' },
      pro: { id: 'Penuh (+ rekomendasi tier)', en: 'Full (+ tier recommendations)' },
      license: { id: 'Penuh (sampai versi beku)', en: 'Full (up to frozen version)' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'local_backup',
      feature: {
        id: `Backup lokal file ${brandConfig.backupExtension} (USB)`,
        en: `Local ${brandConfig.backupExtension} file backup (USB)`,
      },
      free: { id: 'Ya (selalu aktif)', en: 'Yes (always active)' },
      pro: { id: 'Ya (selalu aktif)', en: 'Yes (always active)' },
      license: { id: 'Ya (selalu aktif)', en: 'Yes (always active)' },
      freeAvailable: true,
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'gdrive_backup',
      feature: { id: 'Backup otomatis Google Drive pribadi', en: 'Personal Google Drive auto-backup' },
      free: { id: 'Tidak termasuk', en: 'Not included' },
      pro: { id: 'Ya', en: 'Yes' },
      license: { id: 'Ya (saat perangkat online)', en: 'Yes (when device is online)' },
      freeAvailable: false,
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'receipt',
      feature: { id: 'Tampilan struk kasir', en: 'Receipt branding' },
      free: { id: 'Ada footer branding aplikasi', en: 'Includes app branding footer' },
      pro: { id: 'Bersih (nama toko tanpa footer promosi)', en: 'Clean (shop name, no app footer)' },
      license: {
        id: 'Bersih + baris "Lisensi Resmi: Nama Toko"',
        en: 'Clean + "Lisensi Resmi: Shop Name" line',
      },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: true,
    },
    {
      id: 'ai_tokens',
      feature: { id: 'Kuota Token AI', en: 'AI Token allowance' },
      free: { id: '5 token sekali (welcome)', en: '5 tokens once (welcome)' },
      pro: { id: '+10 token setiap bulan', en: '+10 tokens every month' },
      license: { id: 'Tidak ada bulanan (beli eceran)', en: 'No monthly free (buy à la carte)' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: 'partial',
      highlightLimitation: 'license',
    },
    {
      id: 'feature_updates',
      feature: { id: 'Pembaruan fitur baru', en: 'New feature updates' },
      free: { id: 'Ya', en: 'Yes' },
      pro: { id: 'Ya (selama berlangganan)', en: 'Yes (while subscribed)' },
      license: { id: 'TIDAK (Versi Beku LTS)', en: 'NO (Frozen LTS Version)' },
      freeAvailable: true,
      proAvailable: true,
      licenseAvailable: false,
      highlightLimitation: 'license',
    },
    {
      id: 'security_patches',
      feature: { id: 'Patch bug data & keamanan kritis', en: 'Critical data & security bug patches' },
      free: { id: 'Ya', en: 'Yes' },
      pro: { id: 'Ya', en: 'Yes' },
      license: { id: '12 bulan sejak pembelian', en: '12 months from purchase' },
      freeAvailable: true,
      proAvailable: true,
      licenseAvailable: 'partial',
      highlightLimitation: 'license',
    },
    {
      id: 'support',
      feature: { id: 'Jalur dukungan teknis', en: 'Technical support channel' },
      free: { id: 'Komunitas & panduan FAQ', en: 'Community & FAQ guides' },
      pro: { id: 'WhatsApp prioritas', en: 'Priority WhatsApp' },
      license: { id: 'WhatsApp 90 hari sejak beli', en: 'WhatsApp for 90 days from purchase' },
      freeAvailable: 'partial',
      proAvailable: true,
      licenseAvailable: 'partial',
    },
  ],
}

export interface ProPeriodSummary {
  id: ProPeriodId
  months: number
  priceIDR: number
  formattedPrice: string
  monthlyEquivalentIDR: number
  formattedMonthlyEquivalent: string
  savingsPercent: number
  isHighlighted: boolean
  label: BilingualText
  shortLabel: BilingualText
  billingNote: BilingualText
}

export function getProPeriodSummary(periodId: ProPeriodId): ProPeriodSummary {
  const period = pricingConfig.tiers.pro.periods[periodId]
  const baseMonthly = pricingConfig.tiers.pro.periods.monthly.priceIDR
  const monthlyEquivalentIDR = calculateMonthlyEquivalent(period.priceIDR, period.months)
  const savingsPercent = calculateSavingsPercentage(baseMonthly, period.priceIDR, period.months)

  return {
    id: period.id,
    months: period.months,
    priceIDR: period.priceIDR,
    formattedPrice: formatIDR(period.priceIDR),
    monthlyEquivalentIDR,
    formattedMonthlyEquivalent: formatIDR(monthlyEquivalentIDR),
    savingsPercent,
    isHighlighted: pricingConfig.tiers.pro.highlightedPeriod === period.id,
    label: period.label,
    shortLabel: period.shortLabel,
    billingNote: period.billingNote,
  }
}
