import { brandConfig } from '../config/brand.ts'
import type { BilingualText } from './pricing.ts'

export interface StoryBeatItem {
  id: 'wifi_offline' | 'split_bill' | 'close_shift' | 'net_profit' | 'wholesale_tier'
  queueNumber: string
  title: BilingualText
  support: BilingualText
  statusChip?: BilingualText
}

export interface BusinessChoiceItem {
  id: 'warkop' | 'coffee' | 'wholesale' | 'offline_pc'
  chipLabel: BilingualText
  recommendedTierId: 'free' | 'pro' | 'license'
  planBadge: BilingualText
  oneLiner: BilingualText
  ctaLabel: BilingualText
  ctaHref: string
}

export interface LandingPricingCardCopy {
  name: BilingualText
  tagline: BilingualText
  bullets: BilingualText[]
  ctaLabel: BilingualText
}

export interface DemoMenuItem {
  id: string
  name: string
  category: BilingualText
  unitPriceIDR: number
  wholesaleMinQty: number
  wholesalePriceIDR: number
  hppIDR: number
  imageSrc: string
  defaultQty: number
  assignedPerson: string
}

export const posDemoMenu: DemoMenuItem[] = [
  {
    id: 'kopi-susu',
    name: 'Kopi Susu Gula Aren',
    category: { id: 'Kopi Dingin', en: 'Iced Coffee' },
    unitPriceIDR: 18000,
    wholesaleMinQty: 5,
    wholesalePriceIDR: 16000,
    hppIDR: 8500,
    imageSrc: '/menu/kopi-susu.jpg',
    defaultQty: 2,
    assignedPerson: 'Rian',
  },
  {
    id: 'kopi-hitam',
    name: 'Kopi Hitam Tubruk',
    category: { id: 'Kopi Panas', en: 'Hot Coffee' },
    unitPriceIDR: 10000,
    wholesaleMinQty: 5,
    wholesalePriceIDR: 8500,
    hppIDR: 3800,
    imageSrc: '/menu/kopi-hitam.jpg',
    defaultQty: 1,
    assignedPerson: 'Damar',
  },
  {
    id: 'lemon-tea',
    name: 'Es Lemon Tea',
    category: { id: 'Non-Kopi', en: 'Non-Coffee' },
    unitPriceIDR: 12000,
    wholesaleMinQty: 5,
    wholesalePriceIDR: 10500,
    hppIDR: 4200,
    imageSrc: '/menu/lemon-tea.jpg',
    defaultQty: 1,
    assignedPerson: 'Sinta',
  },
  {
    id: 'macha',
    name: 'Es Matcha Latte',
    category: { id: 'Non-Kopi', en: 'Non-Coffee' },
    unitPriceIDR: 20000,
    wholesaleMinQty: 5,
    wholesalePriceIDR: 18000,
    hppIDR: 9800,
    imageSrc: '/menu/macha.jpg',
    defaultQty: 1,
    assignedPerson: 'Sinta',
  },
]

export const storyBeats: StoryBeatItem[] = [
  {
    id: 'wifi_offline',
    queueNumber: '01',
    title: {
      id: 'WiFi mati? Kasir jalan',
      en: 'WiFi dead? Cashier runs',
    },
    support: {
      id: 'Transaksi tetap tersimpan di HP.',
      en: 'Sales stay saved on phone.',
    },
  },
  {
    id: 'split_bill',
    queueNumber: '02',
    title: {
      id: 'Patungan berempat? Satu ketukan',
      en: 'Splitting four ways? One tap',
    },
    support: {
      id: 'Bagi rata, per item, atau nominal sendiri.',
      en: 'Equal, by item, or custom amount.',
    },
  },
  {
    id: 'close_shift',
    queueNumber: '03',
    title: {
      id: 'Ganti shift tanpa debat soal kas',
      en: 'Change shifts without cash disputes',
    },
    support: {
      id: 'Selisih langsung kelihatan: pas, kurang, lebih.',
      en: 'Difference shows: exact, short, over.',
    },
  },
  {
    id: 'net_profit',
    queueNumber: '04',
    title: {
      id: 'Untung bersih, bukan cuma omzet',
      en: 'Net profit, not just gross sales',
    },
    support: {
      id: 'Laba-rugi otomatis dari modal bahan.',
      en: 'Profit calculated from ingredient costs.',
    },
  },
  {
    id: 'wholesale_tier',
    queueNumber: '05',
    title: {
      id: 'Beli banyak, harga turun sendiri',
      en: 'Buy more, price drops itself',
    },
    support: {
      id: 'Harga grosir bertingkat otomatis.',
      en: 'Automatic tiered wholesale pricing.',
    },
  },
]

export const businessChoices: BusinessChoiceItem[] = [
  {
    id: 'warkop',
    chipLabel: {
      id: 'Warkop',
      en: 'Warkop',
    },
    recommendedTierId: 'free',
    planBadge: {
      id: 'Free / Pro Bulanan',
      en: 'Free / Pro Monthly',
    },
    oneLiner: {
      id: 'Jalan tanpa WiFi, patungan meja, dan hitung kas tiap shift.',
      en: 'Works offline, splits tables, and counts cash every shift.',
    },
    ctaLabel: {
      id: 'Mulai Gratis',
      en: 'Start Free',
    },
    ctaHref: '/#download',
  },
  {
    id: 'coffee',
    chipLabel: {
      id: 'Kedai kopi',
      en: 'Coffee shop',
    },
    recommendedTierId: 'pro',
    planBadge: {
      id: 'Pro Tahunan (Rp37.500/bln)',
      en: 'Pro Yearly (Rp37,500/mo)',
    },
    oneLiner: {
      id: 'Hitung modal HPP resep, struk bersih nama kedai, dan laporan PDF.',
      en: 'Calculates recipe COGS, clean shop receipts, and PDF reports.',
    },
    ctaLabel: {
      id: 'Coba Pro',
      en: 'Try Pro',
    },
    ctaHref: '/#waitlist',
  },
  {
    id: 'wholesale',
    chipLabel: {
      id: 'Grosir / kelontong',
      en: 'Wholesale / grocery',
    },
    recommendedTierId: 'pro',
    planBadge: {
      id: 'Pro / Lisensi',
      en: 'Pro / License',
    },
    oneLiner: {
      id: 'Harga grosir bertingkat, scanner barcode, dan impor 5.000 barang Excel.',
      en: 'Wholesale tiers, barcode scanner, and 5,000-item Excel import.',
    },
    ctaLabel: {
      id: 'Lihat Paket',
      en: 'See Plans',
    },
    ctaHref: '/#harga',
  },
  {
    id: 'offline_pc',
    chipLabel: {
      id: 'PC tanpa internet',
      en: 'Offline PC',
    },
    recommendedTierId: 'license',
    planBadge: {
      id: 'Lisensi Sekali Bayar (Rp449.000)',
      en: 'One-Time License (Rp449,000)',
    },
    oneLiner: {
      id: 'Bayar sekali selamanya di 1 perangkat, aktivasi kode offline.',
      en: 'Pay once forever on 1 device with offline code activation.',
    },
    ctaLabel: {
      id: 'Detail Lisensi',
      en: 'License Info',
    },
    ctaHref: '/lisensi',
  },
]

export const landingPricingCards: Record<'free' | 'pro' | 'license', LandingPricingCardCopy> = {
  free: {
    name: { id: 'Free', en: 'Free' },
    tagline: {
      id: 'Untuk warung mulai rapi.',
      en: 'For small counters starting out.',
    },
    bullets: [
      { id: 'Transaksi offline tanpa batas', en: 'Unlimited offline sales' },
      { id: 'Maks. 30 produk', en: 'Max 30 products' },
      { id: 'Shift kas & patungan rata', en: 'Cash shifts & equal split' },
      { id: `Backup lokal ${brandConfig.backupExtension}`, en: `Local ${brandConfig.backupExtension} backup` },
    ],
    ctaLabel: { id: 'Download Gratis', en: 'Download Free' },
  },
  pro: {
    name: { id: 'Pro', en: 'Pro' },
    tagline: {
      id: 'Untuk kedai ramai.',
      en: 'For busy growing shops.',
    },
    bullets: [
      { id: '5.000 produk & impor Excel', en: '5,000 products & Excel' },
      { id: 'Patungan 3 mode & grosir', en: '3-mode split & wholesale' },
      { id: 'Laba-Rugi PDF & backup Drive', en: 'PDF P&L & Drive backup' },
      { id: '+10 Token AI/bulan', en: '+10 AI Tokens/month' },
    ],
    ctaLabel: { id: 'Daftar minat Pro', en: 'Join Pro waitlist' },
  },
  license: {
    name: { id: 'Lisensi', en: 'License' },
    tagline: {
      id: 'Sekali bayar 1 perangkat.',
      en: 'One-time buyout, 1 device.',
    },
    bullets: [
      { id: 'Fitur lokal Pro selamanya', en: 'Local Pro features forever' },
      { id: 'Aktivasi Kode Perangkat offline', en: 'Offline Device Code activation' },
      { id: 'Patch kritis 12 bulan', en: '12-month critical patches' },
      { id: 'Versi beku tanpa fitur baru', en: 'Frozen version, no new features' },
    ],
    ctaLabel: { id: 'Daftar minat lisensi', en: 'Join license waitlist' },
  },
}

export const merchantProblems = storyBeats.slice(0, 3)
export const featuresContent = storyBeats
export const targetSegments = businessChoices
