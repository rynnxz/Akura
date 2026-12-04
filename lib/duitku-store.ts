import fs from 'node:fs/promises'
import path from 'node:path'
import type { DuitkuNormalizedStatus } from './duitku.ts'

export interface SandboxTransactionRecord {
  merchantOrderId: string
  productId: string
  productName: string
  amountIDR: number
  paymentMethod: string
  paymentMethodName: string
  customerName: string
  customerEmail: string
  reference: string
  paymentUrl: string
  vaNumber?: string
  qrString?: string
  status: DuitkuNormalizedStatus
  statusCode: string
  statusMessage: string
  publisherOrderId?: string
  settlementDate?: string
  issuerCode?: string
  createdAtISO: string
  updatedAtISO: string
  verifiedSource: 'inquiry' | 'callback' | 'transaction_status'
  processedCallbackFingerprints: string[]
  callbackCount: number
}

const memoryStore = new Map<string, SandboxTransactionRecord>()
const LOCAL_STORE_FILE = path.join(process.cwd(), 'data', 'duitku-sandbox-orders.json')
let diskLoaded = false

async function ensureDiskLoaded(): Promise<void> {
  if (diskLoaded || process.env.VERCEL === '1') {
    diskLoaded = true
    return
  }
  diskLoaded = true
  try {
    const raw = await fs.readFile(LOCAL_STORE_FILE, 'utf8')
    const parsed = JSON.parse(raw) as Record<string, SandboxTransactionRecord>
    if (parsed && typeof parsed === 'object') {
      for (const [key, value] of Object.entries(parsed)) {
        if (value && typeof value.merchantOrderId === 'string') {
          memoryStore.set(key, value)
        }
      }
    }
  } catch {
    // First run or unreadable local store; memory map starts empty.
  }
}

async function persistToLocalDisk(): Promise<void> {
  if (process.env.VERCEL === '1') return
  try {
    const dataDir = path.dirname(LOCAL_STORE_FILE)
    await fs.mkdir(dataDir, { recursive: true })
    const serialized = Object.fromEntries(memoryStore.entries())
    await fs.writeFile(LOCAL_STORE_FILE, JSON.stringify(serialized, null, 2), 'utf8')
  } catch {
    // Best-effort local persistence; never block serverless or read-only environments.
  }
}

export function buildCallbackFingerprint(params: {
  merchantOrderId: string
  reference: string
  publisherOrderId: string
  resultCode: string
  amount: string
}): string {
  return [
    params.merchantOrderId.trim(),
    params.reference.trim(),
    params.publisherOrderId.trim(),
    params.resultCode.trim(),
    params.amount.trim(),
  ].join('|')
}

export async function saveSandboxTransaction(
  record: SandboxTransactionRecord
): Promise<SandboxTransactionRecord> {
  await ensureDiskLoaded()
  memoryStore.set(record.merchantOrderId, record)
  await persistToLocalDisk()
  return record
}

export async function getSandboxTransaction(
  merchantOrderId: string
): Promise<SandboxTransactionRecord | null> {
  await ensureDiskLoaded()
  return memoryStore.get(merchantOrderId) ?? null
}

export interface CallbackReconciliationInput {
  merchantOrderId: string
  reference: string
  publisherOrderId: string
  paymentCode: string
  amount: string
  resultCode: string
  normalizedStatus: DuitkuNormalizedStatus
  statusMessage: string
  settlementDate?: string
  issuerCode?: string
  productDetail?: string
}

export interface CallbackReconciliationResult {
  duplicate: boolean
  amountMismatch: boolean
  record: SandboxTransactionRecord
}

/**
 * Idempotently applies a verified Duitku Sandbox callback to the transaction store.
 * - Rejects amount tampering when an existing order amount is known.
 * - Detects duplicate callbacks by exact fingerprint OR already-finalized paid order
 *   so duplicate webhooks never trigger duplicate state transitions.
 */
export async function applyVerifiedCallback(
  input: CallbackReconciliationInput
): Promise<CallbackReconciliationResult> {
  await ensureDiskLoaded()
  const nowISO = new Date().toISOString()
  const fingerprint = buildCallbackFingerprint({
    merchantOrderId: input.merchantOrderId,
    reference: input.reference,
    publisherOrderId: input.publisherOrderId,
    resultCode: input.resultCode,
    amount: input.amount,
  })

  const existing = memoryStore.get(input.merchantOrderId)
  const parsedAmount = Math.round(Number(input.amount))

  if (existing) {
    if (
      Number.isFinite(parsedAmount) &&
      parsedAmount > 0 &&
      existing.amountIDR > 0 &&
      parsedAmount !== existing.amountIDR
    ) {
      return {
        duplicate: false,
        amountMismatch: true,
        record: existing,
      }
    }

    const alreadySeenFingerprint = existing.processedCallbackFingerprints.includes(fingerprint)
    const alreadyPaid = existing.status === 'paid' && existing.verifiedSource !== 'inquiry'

    if (alreadySeenFingerprint || alreadyPaid) {
      return {
        duplicate: true,
        amountMismatch: false,
        record: existing,
      }
    }

    const updated: SandboxTransactionRecord = {
      ...existing,
      reference: input.reference || existing.reference,
      publisherOrderId: input.publisherOrderId || existing.publisherOrderId,
      paymentMethod: input.paymentCode || existing.paymentMethod,
      status: input.normalizedStatus,
      statusCode: input.resultCode,
      statusMessage: input.statusMessage,
      settlementDate: input.settlementDate || existing.settlementDate,
      issuerCode: input.issuerCode || existing.issuerCode,
      updatedAtISO: nowISO,
      verifiedSource: 'callback',
      processedCallbackFingerprints: [...existing.processedCallbackFingerprints, fingerprint],
      callbackCount: existing.callbackCount + 1,
    }

    memoryStore.set(updated.merchantOrderId, updated)
    await persistToLocalDisk()

    return {
      duplicate: false,
      amountMismatch: false,
      record: updated,
    }
  }

  // Callback arrived on a cold serverless instance that did not create the initial order.
  const createdFromCallback: SandboxTransactionRecord = {
    merchantOrderId: input.merchantOrderId,
    productId: 'sandbox_verification_test',
    productName: input.productDetail || 'Produk Uji Verifikasi Duitku Sandbox',
    amountIDR: Number.isFinite(parsedAmount) && parsedAmount > 0 ? parsedAmount : 0,
    paymentMethod: input.paymentCode,
    paymentMethodName: input.paymentCode,
    customerName: 'Penguji Sandbox',
    customerEmail: '',
    reference: input.reference,
    paymentUrl: '',
    status: input.normalizedStatus,
    statusCode: input.resultCode,
    statusMessage: input.statusMessage,
    publisherOrderId: input.publisherOrderId || undefined,
    settlementDate: input.settlementDate || undefined,
    issuerCode: input.issuerCode || undefined,
    createdAtISO: nowISO,
    updatedAtISO: nowISO,
    verifiedSource: 'callback',
    processedCallbackFingerprints: [fingerprint],
    callbackCount: 1,
  }

  memoryStore.set(createdFromCallback.merchantOrderId, createdFromCallback)
  await persistToLocalDisk()

  return {
    duplicate: false,
    amountMismatch: false,
    record: createdFromCallback,
  }
}

export function clearSandboxTransactionStoreForTests(): void {
  memoryStore.clear()
  diskLoaded = true
}
