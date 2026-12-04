import { NextResponse } from 'next/server'
import {
  checkDuitkuSandboxTransactionStatus,
  getDuitkuSandboxConfig,
  isValidSandboxOrderId,
} from '@/lib/duitku'
import { getSandboxTransaction, saveSandboxTransaction } from '@/lib/duitku-store'

export const dynamic = 'force-dynamic'

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const merchantOrderId = (url.searchParams.get('merchantOrderId') ?? '').trim()

  if (!merchantOrderId || !isValidSandboxOrderId(merchantOrderId)) {
    return NextResponse.json(
      {
        ok: false,
        reason: 'invalid_order_id',
        message: 'Nomor merchantOrderId Sandbox tidak valid.',
      },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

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

  // Always verify directly with Duitku Sandbox server-side; never trust redirect query params
  const statusResult = await checkDuitkuSandboxTransactionStatus(
    configResult.config,
    merchantOrderId
  )

  const existing = await getSandboxTransaction(merchantOrderId)

  if (!statusResult.ok) {
    return NextResponse.json(
      {
        ok: false,
        reason: statusResult.notFound ? 'order_not_found' : 'duitku_error',
        message: statusResult.error,
      },
      { status: statusResult.notFound ? 404 : 502, headers: NO_STORE_HEADERS }
    )
  }

  const parsedAmount = Math.round(Number(statusResult.data.amount))
  const nowISO = new Date().toISOString()

  if (existing) {
    const updated = await saveSandboxTransaction({
      ...existing,
      reference: statusResult.data.reference || existing.reference,
      amountIDR:
        Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : existing.amountIDR,
      status: statusResult.data.normalizedStatus,
      statusCode: statusResult.data.statusCode,
      statusMessage: statusResult.data.statusMessage,
      updatedAtISO: nowISO,
      verifiedSource:
        existing.verifiedSource === 'callback' && existing.status === statusResult.data.normalizedStatus
          ? 'callback'
          : 'transaction_status',
    })

    return NextResponse.json(
      {
        ok: true,
        environment: 'sandbox',
        verifiedByServer: true,
        merchantOrderId: updated.merchantOrderId,
        reference: updated.reference,
        amountIDR: updated.amountIDR,
        fee: statusResult.data.fee,
        status: updated.status,
        statusCode: updated.statusCode,
        statusMessage: updated.statusMessage,
        paymentMethod: updated.paymentMethod,
        paymentMethodName: updated.paymentMethodName,
        productName: updated.productName,
        paymentUrl: updated.paymentUrl,
        vaNumber: updated.vaNumber,
        updatedAtISO: updated.updatedAtISO,
        callbackReceived: updated.callbackCount > 0,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    )
  }

  return NextResponse.json(
    {
      ok: true,
      environment: 'sandbox',
      verifiedByServer: true,
      merchantOrderId: statusResult.data.merchantOrderId,
      reference: statusResult.data.reference,
      amountIDR: Number.isFinite(parsedAmount) ? parsedAmount : 0,
      fee: statusResult.data.fee,
      status: statusResult.data.normalizedStatus,
      statusCode: statusResult.data.statusCode,
      statusMessage: statusResult.data.statusMessage,
      paymentMethod: '',
      paymentMethodName: '',
      productName: 'Produk Uji Verifikasi Duitku Sandbox',
      paymentUrl: '',
      updatedAtISO: nowISO,
      callbackReceived: false,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  )
}
