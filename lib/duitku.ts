import crypto from 'node:crypto'
import { brandConfig } from '../config/brand.ts'
import {
  classifyDuitkuPaymentCategory,
  getResolvedSandboxProducts,
  type SandboxPaymentMethodOption,
} from '../config/duitku-sandbox.ts'

/**
 * STRICTLY SANDBOX ONLY.
 * Production Duitku endpoints are intentionally omitted so this integration
 * can never process real customer payments during merchant verification.
 */
export const DUITKU_SANDBOX_BASE_URL = 'https://sandbox.duitku.com/webapi'
export const DUITKU_SANDBOX_ENDPOINTS = {
  getPaymentMethod: `${DUITKU_SANDBOX_BASE_URL}/api/merchant/paymentmethod/getpaymentmethod`,
  createTransaction: `${DUITKU_SANDBOX_BASE_URL}/api/merchant/v2/inquiry`,
  transactionStatus: `${DUITKU_SANDBOX_BASE_URL}/api/merchant/transactionStatus`,
} as const

export type DuitkuSignatureVersion = '1' | '2'
export type DuitkuNormalizedStatus = 'paid' | 'pending' | 'failed'

export interface DuitkuSandboxRuntimeConfig {
  merchantCode: string
  apiKey: string
  env: 'sandbox'
  signatureVersion: DuitkuSignatureVersion
  baseUrl: string
}

export type DuitkuConfigResolution =
  | { ok: true; config: DuitkuSandboxRuntimeConfig }
  | {
      ok: false
      reason: 'production_blocked' | 'missing_credentials'
      message: string
    }

export interface DuitkuInquiryInput {
  merchantOrderId: string
  paymentAmount: number
  paymentMethod: string
  productDetails: string
  customerVaName: string
  email: string
  phoneNumber?: string
  merchantUserInfo?: string
  additionalParam?: string
  callbackUrl: string
  returnUrl: string
  expiryPeriod?: number
  itemDetails?: Array<{ name: string; price: number; quantity: number }>
}

export interface DuitkuInquiryResult {
  merchantCode: string
  reference: string
  paymentUrl: string
  vaNumber?: string
  qrString?: string
  amount: string
  statusCode: string
  statusMessage: string
}

export interface DuitkuTransactionStatusResult {
  merchantOrderId: string
  reference: string
  amount: string
  fee: string
  statusCode: string
  statusMessage: string
  normalizedStatus: DuitkuNormalizedStatus
}

export interface DuitkuCallbackPayload {
  merchantCode: string
  amount: string
  merchantOrderId: string
  productDetail: string
  additionalParam: string
  paymentCode: string
  resultCode: string
  merchantUserId: string
  reference: string
  signature: string
  publisherOrderId: string
  spUserHash: string
  settlementDate: string
  issuerCode: string
  customerName: string
}

export const SANDBOX_ORDER_ID_PREFIX = 'AKR-SB-'
export const SANDBOX_ORDER_ID_REGEX = /^AKR-SB-[A-Z0-9-]{6,42}$/

export function hmacSha256Hex(stringToSign: string, apiKey: string): string {
  return crypto
    .createHmac('sha256', apiKey)
    .update(stringToSign, 'utf8')
    .digest('hex')
    .toLowerCase()
}

export function timingSafeHexEquals(expectedHex: string, actualHex: string): boolean {
  const expectedNorm = expectedHex.trim().toLowerCase()
  const actualNorm = actualHex.trim().toLowerCase()
  if (expectedNorm.length === 0 || expectedNorm.length !== actualNorm.length) {
    return false
  }
  const a = Buffer.from(expectedNorm, 'utf8')
  const b = Buffer.from(actualNorm, 'utf8')
  if (a.length !== b.length) return false
  return crypto.timingSafeEqual(a, b)
}

/**
 * Formats timestamp in Asia/Jakarta (WIB, UTC+7) as "YYYY-MM-DD HH:mm:ss"
 * per Duitku getpaymentmethod specification.
 */
export function formatDuitkuJakartaDatetime(date: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
  const parts = Object.fromEntries(
    formatter.formatToParts(date).map((part) => [part.type, part.value])
  )
  const hour = parts.hour === '24' ? '00' : parts.hour
  return `${parts.year}-${parts.month}-${parts.day} ${hour}:${parts.minute}:${parts.second}`
}

/**
 * Duitku API V2 (April 2026 HMAC-SHA256) signature for Get Payment Method:
 * stringToSign = merchantcode + amount + datetime
 * signature = HMAC_SHA256(stringToSign, apiKey)
 */
export function generatePaymentMethodSignature(params: {
  merchantCode: string
  amount: number
  datetime: string
  apiKey: string
}): string {
  const stringToSign = `${params.merchantCode}${Math.round(params.amount)}${params.datetime}`
  return hmacSha256Hex(stringToSign, params.apiKey)
}

/**
 * Duitku API V2 (April 2026 HMAC-SHA256) signature for v2/inquiry:
 * - signatureVersion "2" (recommended):
 *   stringToSign = merchantCode + merchantOrderId + paymentAmount + email + paymentMethod
 * - signatureVersion "1":
 *   stringToSign = merchantCode + merchantOrderId + paymentAmount
 */
export function generateInquirySignature(params: {
  merchantCode: string
  merchantOrderId: string
  paymentAmount: number
  email: string
  paymentMethod: string
  apiKey: string
  signatureVersion?: DuitkuSignatureVersion
}): string {
  const version = params.signatureVersion ?? '2'
  const amountStr = String(Math.round(params.paymentAmount))
  const stringToSign =
    version === '1'
      ? `${params.merchantCode}${params.merchantOrderId}${amountStr}`
      : `${params.merchantCode}${params.merchantOrderId}${amountStr}${params.email}${params.paymentMethod}`
  return hmacSha256Hex(stringToSign, params.apiKey)
}

/**
 * Duitku API V2 (April 2026 HMAC-SHA256) signature for Callback verification:
 * - signatureVersion "2":
 *   stringToSign = merchantCode + amount + merchantOrderId + reference + paymentCode + resultCode + publisherOrderId
 * - signatureVersion "1":
 *   stringToSign = merchantCode + amount + merchantOrderId
 */
export function generateCallbackSignature(params: {
  merchantCode: string
  amount: string
  merchantOrderId: string
  reference?: string
  paymentCode?: string
  resultCode?: string
  publisherOrderId?: string
  apiKey: string
  signatureVersion?: DuitkuSignatureVersion
}): string {
  const version = params.signatureVersion ?? '2'
  const stringToSign =
    version === '1'
      ? `${params.merchantCode}${params.amount}${params.merchantOrderId}`
      : `${params.merchantCode}${params.amount}${params.merchantOrderId}${params.reference ?? ''}${params.paymentCode ?? ''}${params.resultCode ?? ''}${params.publisherOrderId ?? ''}`
  return hmacSha256Hex(stringToSign, params.apiKey)
}

export function verifyCallbackSignature(params: {
  payload: DuitkuCallbackPayload
  apiKey: string
  signatureVersion?: DuitkuSignatureVersion
}): boolean {
  const expected = generateCallbackSignature({
    merchantCode: params.payload.merchantCode,
    amount: params.payload.amount,
    merchantOrderId: params.payload.merchantOrderId,
    reference: params.payload.reference,
    paymentCode: params.payload.paymentCode,
    resultCode: params.payload.resultCode,
    publisherOrderId: params.payload.publisherOrderId,
    apiKey: params.apiKey,
    signatureVersion: params.signatureVersion ?? '2',
  })
  return timingSafeHexEquals(expected, params.payload.signature)
}

/**
 * Duitku API V2 (April 2026 HMAC-SHA256) signature for Check Transaction Status:
 * stringToSign = merchantCode + merchantOrderId
 * signature = HMAC_SHA256(stringToSign, apiKey)
 */
export function generateTransactionStatusSignature(params: {
  merchantCode: string
  merchantOrderId: string
  apiKey: string
}): string {
  const stringToSign = `${params.merchantCode}${params.merchantOrderId}`
  return hmacSha256Hex(stringToSign, params.apiKey)
}

export function generateSandboxOrderId(now: Date = new Date()): string {
  const stamp = now
    .toISOString()
    .replace(/[-:T.Z]/g, '')
    .slice(0, 14)
  const suffix = crypto.randomBytes(4).toString('hex').toUpperCase()
  return `${SANDBOX_ORDER_ID_PREFIX}${stamp}-${suffix}`
}

export function isValidSandboxOrderId(orderId: string): boolean {
  return SANDBOX_ORDER_ID_REGEX.test(orderId.trim())
}

export function mapDuitkuStatusCode(code: string | undefined): DuitkuNormalizedStatus {
  const clean = (code ?? '').trim()
  if (clean === '00') return 'paid'
  if (clean === '01') return 'pending'
  return 'failed'
}

export function mapDuitkuCallbackResultCode(code: string | undefined): DuitkuNormalizedStatus {
  const clean = (code ?? '').trim()
  if (clean === '00') return 'paid'
  if (clean === '01') return 'failed'
  return 'failed'
}

export function getDuitkuSandboxConfig(
  envSource: Record<string, string | undefined> = process.env
): DuitkuConfigResolution {
  const rawEnv = (envSource.DUITKU_ENV ?? 'sandbox').trim().toLowerCase()
  if (rawEnv !== 'sandbox') {
    return {
      ok: false,
      reason: 'production_blocked',
      message:
        'Integrasi Duitku pada website ini dikunci khusus mode Sandbox (DUITKU_ENV=sandbox) untuk verifikasi merchant. Mode produksi dinonaktifkan.',
    }
  }

  const merchantCode = (envSource.DUITKU_MERCHANT_CODE ?? '').trim()
  const apiKey = (envSource.DUITKU_API_KEY ?? '').trim()
  if (!merchantCode || !apiKey) {
    return {
      ok: false,
      reason: 'missing_credentials',
      message:
        'Kredensial merchant Duitku Sandbox belum dikonfigurasi pada environment server.',
    }
  }

  const rawSigVersion = (envSource.DUITKU_SIGNATURE_VERSION ?? '2').trim()
  const signatureVersion: DuitkuSignatureVersion = rawSigVersion === '1' ? '1' : '2'

  return {
    ok: true,
    config: {
      merchantCode,
      apiKey,
      env: 'sandbox',
      signatureVersion,
      baseUrl: DUITKU_SANDBOX_BASE_URL,
    },
  }
}

export function resolvePublicSiteOrigin(request?: Request): string {
  const explicit = process.env.DUITKU_BASE_URL?.trim()
  if (explicit && /^https?:\/\/.+/.test(explicit)) {
    return explicit.replace(/\/+$/, '')
  }

  if (process.env.VERCEL === '1') {
    if (process.env.VERCEL_ENV === 'production') {
      return brandConfig.siteUrl.replace(/\/+$/, '')
    }
    if (process.env.VERCEL_URL) {
      return `https://${process.env.VERCEL_URL.replace(/\/+$/, '')}`
    }
  }

  if (request) {
    try {
      const url = new URL(request.url)
      if (url.origin && url.origin !== 'null') {
        return url.origin.replace(/\/+$/, '')
      }
    } catch {
      // Fallback to brandConfig.siteUrl below
    }
  }

  return brandConfig.siteUrl.replace(/\/+$/, '')
}

export function getSandboxProductById(productId: string) {
  const products = getResolvedSandboxProducts(process.env.DUITKU_SANDBOX_TEST_AMOUNT)
  return products.find((p) => p.id === productId) ?? null
}

function assertSandboxEndpoint(url: string) {
  if (!url.startsWith(`${DUITKU_SANDBOX_BASE_URL}/`)) {
    throw new Error('Blocked non-sandbox Duitku endpoint request.')
  }
}

export async function fetchDuitkuSandboxPaymentMethods(
  config: DuitkuSandboxRuntimeConfig,
  amount: number,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: true; methods: SandboxPaymentMethodOption[] } | { ok: false; error: string }> {
  assertSandboxEndpoint(DUITKU_SANDBOX_ENDPOINTS.getPaymentMethod)

  const datetime = formatDuitkuJakartaDatetime()
  const signature = generatePaymentMethodSignature({
    merchantCode: config.merchantCode,
    amount,
    datetime,
    apiKey: config.apiKey,
  })

  const payload = {
    merchantcode: config.merchantCode,
    amount: Math.round(amount),
    datetime,
    signature,
  }

  try {
    const response = await fetchImpl(DUITKU_SANDBOX_ENDPOINTS.getPaymentMethod, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    })

    const rawText = await response.text()
    let data: Record<string, unknown> = {}
    try {
      data = JSON.parse(rawText) as Record<string, unknown>
    } catch {
      return {
        ok: false,
        error: `Respon Duitku Sandbox tidak valid (HTTP ${response.status}).`,
      }
    }

    if (!response.ok || data.responseCode !== '00' || !Array.isArray(data.paymentFee)) {
      const msg =
        (typeof data.Message === 'string' && data.Message) ||
        (typeof data.responseMessage === 'string' && data.responseMessage) ||
        `HTTP ${response.status}`
      return {
        ok: false,
        error: `Gagal mengambil metode pembayaran Duitku Sandbox: ${msg}`,
      }
    }

    const preferredOrder = ['BC', 'BR', 'I1', 'M2', 'BV', 'BT', 'VA', 'B1', 'NC', 'DA', 'OV', 'SA', 'SP', 'NQ', 'IR', 'FT', 'VC']
    const methods: SandboxPaymentMethodOption[] = data.paymentFee
      .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
      .map((item) => {
        const code = String(item.paymentMethod ?? '').trim().toUpperCase()
        return {
          paymentMethod: code,
          paymentName: String(item.paymentName ?? code).trim(),
          paymentImage:
            typeof item.paymentImage === 'string' && item.paymentImage.startsWith('https://')
              ? item.paymentImage
              : undefined,
          totalFee: String(item.totalFee ?? '0'),
          category: classifyDuitkuPaymentCategory(code),
        }
      })
      .filter((m) => m.paymentMethod.length > 0 && !/test edit/i.test(m.paymentName) && m.paymentMethod !== 'IV')
      .sort((a, b) => {
        const idxA = preferredOrder.indexOf(a.paymentMethod)
        const idxB = preferredOrder.indexOf(b.paymentMethod)
        const rankA = idxA === -1 ? 999 : idxA
        const rankB = idxB === -1 ? 999 : idxB
        return rankA - rankB
      })

    return { ok: true, methods }
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Network error'
    return {
      ok: false,
      error: `Koneksi ke Duitku Sandbox gagal: ${reason}`,
    }
  }
}

export async function createDuitkuSandboxTransaction(
  config: DuitkuSandboxRuntimeConfig,
  input: DuitkuInquiryInput,
  fetchImpl: typeof fetch = fetch
): Promise<{ ok: true; data: DuitkuInquiryResult } | { ok: false; error: string }> {
  assertSandboxEndpoint(DUITKU_SANDBOX_ENDPOINTS.createTransaction)

  const paymentAmount = Math.round(input.paymentAmount)
  const signature = generateInquirySignature({
    merchantCode: config.merchantCode,
    merchantOrderId: input.merchantOrderId,
    paymentAmount,
    email: input.email,
    paymentMethod: input.paymentMethod,
    apiKey: config.apiKey,
    signatureVersion: config.signatureVersion,
  })

  const body = {
    merchantCode: config.merchantCode,
    paymentAmount,
    paymentMethod: input.paymentMethod,
    merchantOrderId: input.merchantOrderId,
    productDetails: input.productDetails.slice(0, 255),
    additionalParam: input.additionalParam ?? '',
    merchantUserInfo: (input.merchantUserInfo ?? input.email).slice(0, 255),
    customerVaName: input.customerVaName.slice(0, 20),
    email: input.email.slice(0, 255),
    phoneNumber: (input.phoneNumber ?? '').slice(0, 50),
    itemDetails: input.itemDetails ?? [
      {
        name: input.productDetails.slice(0, 50),
        price: paymentAmount,
        quantity: 1,
      },
    ],
    callbackUrl: input.callbackUrl,
    returnUrl: input.returnUrl,
    signature,
    signatureVersion: config.signatureVersion,
    expiryPeriod: input.expiryPeriod ?? 60,
  }

  try {
    const response = await fetchImpl(DUITKU_SANDBOX_ENDPOINTS.createTransaction, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(30000),
    })

    const rawText = await response.text()
    let data: Record<string, unknown> = {}
    try {
      data = JSON.parse(rawText) as Record<string, unknown>
    } catch {
      return {
        ok: false,
        error: `Respon transaksi Duitku Sandbox tidak valid (HTTP ${response.status}).`,
      }
    }

    const statusCode = String(data.statusCode ?? '')
    const paymentUrl = typeof data.paymentUrl === 'string' ? data.paymentUrl.trim() : ''

    let validSandboxRedirect = false
    if (paymentUrl) {
      try {
        const parsedRedirect = new URL(paymentUrl)
        validSandboxRedirect =
          parsedRedirect.protocol === 'https:' &&
          (parsedRedirect.hostname === 'sandbox.duitku.com' ||
            parsedRedirect.hostname === 'app-sandbox.duitku.com' ||
            parsedRedirect.hostname.endsWith('.duitku.com'))
      } catch {
        validSandboxRedirect = false
      }
    }

    if (!response.ok || statusCode !== '00' || !validSandboxRedirect) {
      const msg =
        (typeof data.Message === 'string' && data.Message) ||
        (typeof data.statusMessage === 'string' && data.statusMessage) ||
        (!validSandboxRedirect ? 'URL pembayaran Duitku Sandbox tidak valid.' : `HTTP ${response.status}`)
      const qrisHint = /qr string/i.test(msg)
        ? ' (Simulator QRIS di server Duitku Sandbox sedang bermasalah; silakan pilih metode Virtual Account seperti BCA VA, BRI VA, atau Maybank VA untuk uji coba.)'
        : ''
      return {
        ok: false,
        error: `Duitku Sandbox menolak permintaan transaksi: ${msg}${qrisHint}`,
      }
    }

    return {
      ok: true,
      data: {
        merchantCode: String(data.merchantCode ?? config.merchantCode),
        reference: String(data.reference ?? ''),
        paymentUrl,
        vaNumber: typeof data.vaNumber === 'string' ? data.vaNumber : undefined,
        qrString: typeof data.qrString === 'string' ? data.qrString : undefined,
        amount: String(data.amount ?? paymentAmount),
        statusCode,
        statusMessage: String(data.statusMessage ?? 'SUCCESS'),
      },
    }
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Network error'
    return {
      ok: false,
      error: `Gagal menghubungi Duitku Sandbox: ${reason}`,
    }
  }
}

export async function checkDuitkuSandboxTransactionStatus(
  config: DuitkuSandboxRuntimeConfig,
  merchantOrderId: string,
  fetchImpl: typeof fetch = fetch
): Promise<
  { ok: true; data: DuitkuTransactionStatusResult } | { ok: false; error: string; notFound?: boolean }
> {
  assertSandboxEndpoint(DUITKU_SANDBOX_ENDPOINTS.transactionStatus)

  const signature = generateTransactionStatusSignature({
    merchantCode: config.merchantCode,
    merchantOrderId,
    apiKey: config.apiKey,
  })

  const body = {
    merchantCode: config.merchantCode,
    merchantOrderId,
    signature,
  }

  try {
    const response = await fetchImpl(DUITKU_SANDBOX_ENDPOINTS.transactionStatus, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
      cache: 'no-store',
      signal: AbortSignal.timeout(12000),
    })

    const rawText = await response.text()
    let data: Record<string, unknown> = {}
    try {
      data = JSON.parse(rawText) as Record<string, unknown>
    } catch {
      return {
        ok: false,
        error: `Respon cek status Duitku Sandbox tidak valid (HTTP ${response.status}).`,
      }
    }

    if (!response.ok || typeof data.statusCode !== 'string') {
      const msg =
        (typeof data.Message === 'string' && data.Message) ||
        (typeof data.statusMessage === 'string' && data.statusMessage) ||
        `HTTP ${response.status}`
      return {
        ok: false,
        error: `Gagal memverifikasi status transaksi di Duitku Sandbox: ${msg}`,
        notFound: response.status === 404 || /not found|tidak ditemukan/i.test(msg),
      }
    }

    const statusCode = String(data.statusCode)
    return {
      ok: true,
      data: {
        merchantOrderId: String(data.merchantOrderId ?? merchantOrderId),
        reference: String(data.reference ?? ''),
        amount: String(data.amount ?? '0'),
        fee: String(data.fee ?? '0'),
        statusCode,
        statusMessage: String(data.statusMessage ?? ''),
        normalizedStatus: mapDuitkuStatusCode(statusCode),
      },
    }
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Network error'
    return {
      ok: false,
      error: `Koneksi verifikasi Duitku Sandbox gagal: ${reason}`,
    }
  }
}
