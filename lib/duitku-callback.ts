import {
  checkDuitkuSandboxTransactionStatus,
  isValidSandboxOrderId,
  mapDuitkuCallbackResultCode,
  verifyCallbackSignature,
  type DuitkuCallbackPayload,
  type DuitkuNormalizedStatus,
  type DuitkuSandboxRuntimeConfig,
  type DuitkuTransactionStatusResult,
} from './duitku.ts'
import { applyVerifiedCallback, type SandboxTransactionRecord } from './duitku-store.ts'

export interface ProcessedCallbackResult {
  httpStatus: number
  body: {
    ok: boolean
    duplicate?: boolean
    merchantOrderId?: string
    status?: DuitkuNormalizedStatus
    message: string
  }
  record?: SandboxTransactionRecord
}

export type TransactionStatusVerifier = (
  config: DuitkuSandboxRuntimeConfig,
  merchantOrderId: string
) => Promise<
  { ok: true; data: DuitkuTransactionStatusResult } | { ok: false; error: string; notFound?: boolean }
>

export function parseDuitkuCallbackFields(
  raw: Record<string, string | undefined | null>
): DuitkuCallbackPayload {
  const pick = (key: string) => (raw[key] ?? '').trim()
  return {
    merchantCode: pick('merchantCode'),
    amount: pick('amount'),
    merchantOrderId: pick('merchantOrderId'),
    productDetail: pick('productDetail') || pick('productDetails'),
    additionalParam: pick('additionalParam'),
    paymentCode: pick('paymentCode'),
    resultCode: pick('resultCode'),
    merchantUserId: pick('merchantUserId'),
    reference: pick('reference'),
    signature: pick('signature'),
    publisherOrderId: pick('publisherOrderId'),
    spUserHash: pick('spUserHash'),
    settlementDate: pick('settlementDate'),
    issuerCode: pick('issuerCode'),
    customerName: pick('customerName'),
  }
}

/**
 * Validates and idempotently reconciles an incoming Duitku Sandbox callback:
 * 1. Validates required fields and AKURA Sandbox order ID format
 * 2. Validates merchantCode matches server config
 * 3. Verifies official HMAC-SHA256 signature using constant-time comparison
 * 4. Cross-verifies transaction status & amount directly with Duitku transactionStatus API
 * 5. Protects against duplicate callbacks via fingerprint & finalized state tracking
 */
export async function processDuitkuSandboxCallback(params: {
  payload: DuitkuCallbackPayload
  config: DuitkuSandboxRuntimeConfig
  verifyStatusWithDuitku?: TransactionStatusVerifier
}): Promise<ProcessedCallbackResult> {
  const { payload, config } = params
  const verifyStatus = params.verifyStatusWithDuitku ?? checkDuitkuSandboxTransactionStatus

  if (
    !payload.merchantCode ||
    !payload.amount ||
    !payload.merchantOrderId ||
    !payload.signature ||
    !payload.resultCode
  ) {
    return {
      httpStatus: 400,
      body: { ok: false, message: 'Bad Parameter: missing required Duitku callback fields.' },
    }
  }

  if (payload.merchantCode !== config.merchantCode) {
    return {
      httpStatus: 403,
      body: { ok: false, message: 'Forbidden: merchantCode mismatch.' },
    }
  }

  if (!isValidSandboxOrderId(payload.merchantOrderId)) {
    return {
      httpStatus: 400,
      body: { ok: false, message: 'Invalid sandbox merchantOrderId format.' },
    }
  }

  const parsedAmount = Number(payload.amount)
  if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
    return {
      httpStatus: 400,
      body: { ok: false, message: 'Invalid transaction amount in callback.' },
    }
  }

  const signatureValid = verifyCallbackSignature({
    payload,
    apiKey: config.apiKey,
    signatureVersion: config.signatureVersion,
  })

  if (!signatureValid) {
    return {
      httpStatus: 403,
      body: { ok: false, message: 'Bad Signature.' },
    }
  }

  // Server-to-server cross-verification against Duitku Sandbox transactionStatus API
  const statusCheck = await verifyStatus(config, payload.merchantOrderId)
  if (!statusCheck.ok) {
    return {
      httpStatus: 502,
      body: {
        ok: false,
        merchantOrderId: payload.merchantOrderId,
        message: 'Could not cross-verify transaction status with Duitku Sandbox; please retry.',
      },
    }
  }

  const verifiedAmount = Math.round(Number(statusCheck.data.amount))
  if (
    Number.isFinite(verifiedAmount) &&
    verifiedAmount > 0 &&
    Math.round(parsedAmount) !== verifiedAmount
  ) {
    return {
      httpStatus: 400,
      body: {
        ok: false,
        merchantOrderId: payload.merchantOrderId,
        message: 'Amount mismatch between callback payload and Duitku transactionStatus.',
      },
    }
  }

  const callbackStatus = mapDuitkuCallbackResultCode(payload.resultCode)
  // Authoritative status comes from Duitku transactionStatus cross-check:
  // never elevate an unpaid transaction to "paid" if Duitku reports pending/canceled.
  const authoritativeStatus: DuitkuNormalizedStatus =
    statusCheck.data.normalizedStatus === 'paid' && callbackStatus === 'paid'
      ? 'paid'
      : statusCheck.data.normalizedStatus

  const reconciled = await applyVerifiedCallback({
    merchantOrderId: payload.merchantOrderId,
    reference: statusCheck.data.reference || payload.reference,
    publisherOrderId: payload.publisherOrderId,
    paymentCode: payload.paymentCode,
    amount: String(Math.round(parsedAmount)),
    resultCode: statusCheck.data.statusCode || payload.resultCode,
    normalizedStatus: authoritativeStatus,
    statusMessage:
      statusCheck.data.statusMessage ||
      (authoritativeStatus === 'paid' ? 'SUCCESS' : 'FAILED'),
    settlementDate: payload.settlementDate,
    issuerCode: payload.issuerCode,
    productDetail: payload.productDetail,
  })

  if (reconciled.amountMismatch) {
    return {
      httpStatus: 400,
      body: {
        ok: false,
        merchantOrderId: payload.merchantOrderId,
        message: 'Callback amount does not match recorded sandbox order amount.',
      },
    }
  }

  return {
    httpStatus: 200,
    body: {
      ok: true,
      duplicate: reconciled.duplicate,
      merchantOrderId: payload.merchantOrderId,
      status: reconciled.record.status,
      message: reconciled.duplicate ? 'Duplicate callback acknowledged.' : 'OK',
    },
    record: reconciled.record,
  }
}
