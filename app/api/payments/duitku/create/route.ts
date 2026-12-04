import { NextResponse } from 'next/server'
import { z } from 'zod'
import {
  createDuitkuSandboxTransaction,
  generateSandboxOrderId,
  getDuitkuSandboxConfig,
  getSandboxProductById,
  resolvePublicSiteOrigin,
} from '@/lib/duitku'
import { saveSandboxTransaction } from '@/lib/duitku-store'

export const dynamic = 'force-dynamic'

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
}

const createSandboxOrderSchema = z.object({
  productId: z.enum(['sandbox_verification_test', 'sandbox_pro_preview_test']),
  paymentMethod: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{2,4}$/, 'Kode metode pembayaran tidak valid.'),
  paymentMethodName: z.string().trim().max(80).optional(),
  customerName: z
    .string()
    .trim()
    .min(2, 'Nama penguji minimal 2 karakter.')
    .max(40, 'Nama penguji maksimal 40 karakter.'),
  customerEmail: z
    .string()
    .trim()
    .email('Format email tidak valid.')
    .max(120, 'Email terlalu panjang.'),
  phoneNumber: z
    .string()
    .trim()
    .max(25, 'Nomor telepon terlalu panjang.')
    .optional()
    .default(''),
})

export async function POST(request: Request) {
  const configResult = getDuitkuSandboxConfig()
  if (!configResult.ok) {
    const status = configResult.reason === 'production_blocked' ? 403 : 503
    return NextResponse.json(
      {
        ok: false,
        reason: configResult.reason,
        message: configResult.message,
      },
      { status, headers: NO_STORE_HEADERS }
    )
  }

  let rawBody: unknown
  try {
    rawBody = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, reason: 'invalid_json', message: 'Payload JSON tidak valid.' },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

  const parsed = createSandboxOrderSchema.safeParse(rawBody)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    return NextResponse.json(
      {
        ok: false,
        reason: 'validation_error',
        field: firstIssue?.path.join('.') || 'general',
        message: firstIssue?.message || 'Data uji transaksi tidak valid.',
      },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

  const product = getSandboxProductById(parsed.data.productId)
  if (!product) {
    return NextResponse.json(
      {
        ok: false,
        reason: 'invalid_product',
        message: 'Produk uji coba tidak ditemukan.',
      },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

  const normalizedPhone = parsed.data.phoneNumber.replace(/[^\d]/g, '').slice(0, 16)
  const merchantOrderId = generateSandboxOrderId()
  const origin = resolvePublicSiteOrigin(request)
  const callbackUrl = `${origin}/api/payments/duitku/callback`
  const returnUrl = `${origin}/sandbox-payment`

  const inquiryResult = await createDuitkuSandboxTransaction(configResult.config, {
    merchantOrderId,
    paymentAmount: product.amountIDR,
    paymentMethod: parsed.data.paymentMethod,
    productDetails: `AKURA POS - ${product.name.id}`,
    customerVaName: parsed.data.customerName.slice(0, 20),
    email: parsed.data.customerEmail,
    phoneNumber: normalizedPhone,
    merchantUserInfo: parsed.data.customerEmail,
    additionalParam: encodeURIComponent(`sandbox_product=${product.id}`),
    callbackUrl,
    returnUrl,
    expiryPeriod: 60,
    itemDetails: [
      {
        name: product.shortLabel.id.slice(0, 50),
        price: product.amountIDR,
        quantity: 1,
      },
    ],
  })

  if (!inquiryResult.ok) {
    return NextResponse.json(
      {
        ok: false,
        reason: 'duitku_error',
        message: inquiryResult.error,
      },
      { status: 502, headers: NO_STORE_HEADERS }
    )
  }

  const nowISO = new Date().toISOString()
  await saveSandboxTransaction({
    merchantOrderId,
    productId: product.id,
    productName: product.name.id,
    amountIDR: product.amountIDR,
    paymentMethod: parsed.data.paymentMethod,
    paymentMethodName: parsed.data.paymentMethodName || parsed.data.paymentMethod,
    customerName: parsed.data.customerName,
    customerEmail: parsed.data.customerEmail,
    reference: inquiryResult.data.reference,
    paymentUrl: inquiryResult.data.paymentUrl,
    vaNumber: inquiryResult.data.vaNumber,
    qrString: inquiryResult.data.qrString,
    status: 'pending',
    statusCode: '01',
    statusMessage: 'PENDING',
    createdAtISO: nowISO,
    updatedAtISO: nowISO,
    verifiedSource: 'inquiry',
    processedCallbackFingerprints: [],
    callbackCount: 0,
  })

  return NextResponse.json(
    {
      ok: true,
      environment: 'sandbox',
      merchantOrderId,
      reference: inquiryResult.data.reference,
      paymentUrl: inquiryResult.data.paymentUrl,
      amountIDR: product.amountIDR,
      paymentMethod: parsed.data.paymentMethod,
      vaNumber: inquiryResult.data.vaNumber,
      qrString: inquiryResult.data.qrString,
      status: 'pending',
    },
    { status: 200, headers: NO_STORE_HEADERS }
  )
}
