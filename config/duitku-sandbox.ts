import { pricingConfig, type BilingualText } from '../content/pricing.ts'

export interface SandboxTestProduct {
  id: 'sandbox_verification_test' | 'sandbox_pro_preview_test'
  name: BilingualText
  shortLabel: BilingualText
  description: BilingualText
  defaultAmountIDR: number
  isConfigurableAmount: boolean
  sandboxNotice: BilingualText
}

export interface SandboxPaymentMethodOption {
  paymentMethod: string
  paymentName: string
  paymentImage?: string
  totalFee: string
  category: 'qris' | 'va' | 'ewallet' | 'retail' | 'card' | 'other'
}

export const DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR = 10000
export const DUITKU_SANDBOX_MIN_AMOUNT_IDR = 10000
export const DUITKU_SANDBOX_MAX_AMOUNT_IDR = 10000000

/**
 * Client-safe catalog of Duitku Sandbox verification test products.
 * None of these items activate commercial subscriptions or process real funds.
 */
export const sandboxTestProducts: SandboxTestProduct[] = [
  {
    id: 'sandbox_verification_test',
    name: {
      id: 'Produk Uji Verifikasi Duitku Sandbox',
      en: 'Duitku Sandbox Verification Test Item',
    },
    shortLabel: {
      id: 'Uji Verifikasi (Default)',
      en: 'Verification Test (Default)',
    },
    description: {
      id: 'Item uji coba standar untuk memverifikasi alur pembuatan transaksi, redirect, callback, dan pengecekan status di Duitku Sandbox. Tidak mengaktifkan paket berbayar.',
      en: 'Standard test item to verify transaction creation, redirect, callback, and server status checks in Duitku Sandbox. Does not activate any paid plan.',
    },
    defaultAmountIDR: DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR,
    isConfigurableAmount: true,
    sandboxNotice: {
      id: 'Nominal uji dapat dikonfigurasi oleh pemilik usaha di server (default Rp10.000).',
      en: 'Test amount is configurable by the store owner on the server (default Rp10,000).',
    },
  },
  {
    id: 'sandbox_pro_preview_test',
    name: {
      id: 'Simulasi Checkout Pro 30 Hari (Khusus Sandbox)',
      en: 'Pro 30-Day Checkout Simulation (Sandbox Only)',
    },
    shortLabel: {
      id: 'Simulasi Pro 30 Hari',
      en: 'Pro 30-Day Simulation',
    },
    description: {
      id: 'Menggunakan nominal referensi pratinjau Pro 30 hari dari katalog AKURA POS hanya untuk uji integrasi Duitku Sandbox. Tidak menagih uang asli dan tidak mengaktifkan akun Pro.',
      en: 'Uses the published Pro 30-day preview reference amount strictly for Duitku Sandbox testing. Charges no real funds and does not activate a live Pro account.',
    },
    defaultAmountIDR: pricingConfig.tiers.pro.periods.monthly.priceIDR,
    isConfigurableAmount: false,
    sandboxNotice: {
      id: 'Hanya simulasi Sandbox. Aktivasi Pro komersial belum dibuka.',
      en: 'Sandbox simulation only. Commercial Pro billing is not open yet.',
    },
  },
]

/**
 * Reference list of standard Duitku Sandbox payment codes shown as read-only preview
 * when DUITKU_MERCHANT_CODE / DUITKU_API_KEY have not been configured yet.
 * When credentials are present, live active methods are fetched directly from
 * Duitku Sandbox getpaymentmethod API.
 */
export const duitkuReferenceSandboxMethods: SandboxPaymentMethodOption[] = [
  {
    paymentMethod: 'SP',
    paymentName: 'QRIS (ShopeePay / Nasional)',
    totalFee: '0',
    category: 'qris',
  },
  {
    paymentMethod: 'NQ',
    paymentName: 'QRIS (Nobu Bank)',
    totalFee: '0',
    category: 'qris',
  },
  {
    paymentMethod: 'BC',
    paymentName: 'BCA Virtual Account',
    totalFee: '0',
    category: 'va',
  },
  {
    paymentMethod: 'M2',
    paymentName: 'Mandiri Virtual Account',
    totalFee: '0',
    category: 'va',
  },
  {
    paymentMethod: 'I1',
    paymentName: 'BNI Virtual Account',
    totalFee: '0',
    category: 'va',
  },
  {
    paymentMethod: 'BR',
    paymentName: 'BRI Virtual Account (BRIVA)',
    totalFee: '0',
    category: 'va',
  },
  {
    paymentMethod: 'OV',
    paymentName: 'OVO',
    totalFee: '0',
    category: 'ewallet',
  },
  {
    paymentMethod: 'DA',
    paymentName: 'DANA',
    totalFee: '0',
    category: 'ewallet',
  },
]

export function classifyDuitkuPaymentCategory(
  code: string
): SandboxPaymentMethodOption['category'] {
  const upper = code.trim().toUpperCase()
  if (['SP', 'NQ', 'SQ', 'GQ'].includes(upper)) return 'qris'
  if (['BC', 'M2', 'VA', 'I1', 'B1', 'BT', 'A1', 'AG', 'NC', 'BR', 'S1', 'DM', 'BV'].includes(upper)) {
    return 'va'
  }
  if (['OV', 'SA', 'LF', 'LA', 'DA', 'SL', 'OL', 'JP'].includes(upper)) return 'ewallet'
  if (['FT', 'IR'].includes(upper)) return 'retail'
  if (['VC'].includes(upper)) return 'card'
  return 'other'
}

export function resolveConfiguredSandboxTestAmount(rawEnvValue?: string): number {
  if (!rawEnvValue || rawEnvValue.trim().length === 0) {
    return DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR
  }
  const parsed = Number.parseInt(rawEnvValue.trim(), 10)
  if (
    !Number.isFinite(parsed) ||
    parsed < DUITKU_SANDBOX_MIN_AMOUNT_IDR ||
    parsed > DUITKU_SANDBOX_MAX_AMOUNT_IDR
  ) {
    return DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR
  }
  return parsed
}

export function getResolvedSandboxProducts(rawTestAmountEnv?: string) {
  const configuredAmount = resolveConfiguredSandboxTestAmount(rawTestAmountEnv)
  return sandboxTestProducts.map((product) => ({
    ...product,
    amountIDR: product.isConfigurableAmount ? configuredAmount : product.defaultAmountIDR,
  }))
}
