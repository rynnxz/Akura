import { NextResponse } from 'next/server'
import { getDuitkuSandboxConfig } from '@/lib/duitku'
import {
  parseDuitkuCallbackFields,
  processDuitkuSandboxCallback,
} from '@/lib/duitku-callback'

export const dynamic = 'force-dynamic'

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
}

async function readCallbackParams(
  request: Request
): Promise<Record<string, string | undefined> | null> {
  const contentType = (request.headers.get('content-type') ?? '').toLowerCase()

  try {
    if (contentType.includes('application/json')) {
      const json = (await request.json()) as Record<string, unknown>
      const out: Record<string, string> = {}
      for (const [key, val] of Object.entries(json)) {
        if (val !== undefined && val !== null) {
          out[key] = String(val)
        }
      }
      return out
    }

    const rawText = await request.text()
    if (!rawText.trim()) return {}

    const params = new URLSearchParams(rawText)
    const out: Record<string, string> = {}
    for (const [key, val] of params.entries()) {
      out[key] = val
    }
    return out
  } catch {
    return null
  }
}

export async function POST(request: Request) {
  const configResult = getDuitkuSandboxConfig()
  if (!configResult.ok) {
    const status = configResult.reason === 'production_blocked' ? 403 : 503
    return NextResponse.json(
      { ok: false, message: configResult.message },
      { status, headers: NO_STORE_HEADERS }
    )
  }

  const rawFields = await readCallbackParams(request)
  if (!rawFields) {
    return NextResponse.json(
      { ok: false, message: 'Unable to parse Duitku callback body.' },
      { status: 400, headers: NO_STORE_HEADERS }
    )
  }

  const payload = parseDuitkuCallbackFields(rawFields)
  const result = await processDuitkuSandboxCallback({
    payload,
    config: configResult.config,
  })

  // Optional forwarding to an owner webhook (non-blocking, sanitized, zero secrets)
  const webhookUrl = process.env.DUITKU_CALLBACK_WEBHOOK_URL?.trim()
  if (result.httpStatus === 200 && result.record && !result.body.duplicate && webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'akura_duitku_sandbox_callback',
          environment: 'sandbox',
          merchantOrderId: result.record.merchantOrderId,
          reference: result.record.reference,
          publisherOrderId: result.record.publisherOrderId,
          amountIDR: result.record.amountIDR,
          paymentMethod: result.record.paymentMethod,
          status: result.record.status,
          statusCode: result.record.statusCode,
          updatedAtISO: result.record.updatedAtISO,
        }),
        signal: AbortSignal.timeout(5000),
      })
    } catch {
      // Never fail callback acknowledgement if optional owner notification webhook is offline
    }
  }

  return NextResponse.json(result.body, {
    status: result.httpStatus,
    headers: NO_STORE_HEADERS,
  })
}
