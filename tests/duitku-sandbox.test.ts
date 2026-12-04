import test from 'node:test'
import assert from 'node:assert/strict'
import crypto from 'node:crypto'
import fs from 'node:fs'
import path from 'node:path'
import { brandConfig, DEFAULT_OPERATIONAL_ADDRESS } from '../config/brand.ts'
import {
  DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR,
  resolveConfiguredSandboxTestAmount,
} from '../config/duitku-sandbox.ts'
import {
  DUITKU_SANDBOX_BASE_URL,
  DUITKU_SANDBOX_ENDPOINTS,
  formatDuitkuJakartaDatetime,
  generateCallbackSignature,
  generateInquirySignature,
  generatePaymentMethodSignature,
  generateSandboxOrderId,
  generateTransactionStatusSignature,
  getDuitkuSandboxConfig,
  isValidSandboxOrderId,
  verifyCallbackSignature,
} from '../lib/duitku.ts'
import {
  clearSandboxTransactionStoreForTests,
  saveSandboxTransaction,
} from '../lib/duitku-store.ts'
import {
  parseDuitkuCallbackFields,
  processDuitkuSandboxCallback,
} from '../lib/duitku-callback.ts'

const TEST_MERCHANT_CODE = 'DS_TEST_0001'
const TEST_API_KEY = 'sandbox_test_secret_key_never_prod_123456'

test('Duitku integration is strictly locked to https://sandbox.duitku.com/webapi and blocks production mode', () => {
  assert.equal(DUITKU_SANDBOX_BASE_URL, 'https://sandbox.duitku.com/webapi')
  assert.ok(DUITKU_SANDBOX_ENDPOINTS.getPaymentMethod.startsWith('https://sandbox.duitku.com/webapi/'))
  assert.ok(DUITKU_SANDBOX_ENDPOINTS.createTransaction.startsWith('https://sandbox.duitku.com/webapi/'))
  assert.ok(DUITKU_SANDBOX_ENDPOINTS.transactionStatus.startsWith('https://sandbox.duitku.com/webapi/'))

  const prodAttempt = getDuitkuSandboxConfig({
    DUITKU_ENV: 'production',
    DUITKU_MERCHANT_CODE: TEST_MERCHANT_CODE,
    DUITKU_API_KEY: TEST_API_KEY,
  })
  assert.equal(prodAttempt.ok, false)
  if (!prodAttempt.ok) {
    assert.equal(prodAttempt.reason, 'production_blocked')
  }

  const missingCreds = getDuitkuSandboxConfig({
    DUITKU_ENV: 'sandbox',
  })
  assert.equal(missingCreds.ok, false)
  if (!missingCreds.ok) {
    assert.equal(missingCreds.reason, 'missing_credentials')
  }

  const validSandbox = getDuitkuSandboxConfig({
    DUITKU_ENV: 'sandbox',
    DUITKU_MERCHANT_CODE: TEST_MERCHANT_CODE,
    DUITKU_API_KEY: TEST_API_KEY,
  })
  assert.equal(validSandbox.ok, true)
  if (validSandbox.ok) {
    assert.equal(validSandbox.config.env, 'sandbox')
    assert.equal(validSandbox.config.signatureVersion, '2')
  }
})

test('Duitku HMAC-SHA256 signatures match official April 2026 Duitku API V2 specifications', () => {
  const datetime = '2026-12-04 14:30:00'
  const methodSig = generatePaymentMethodSignature({
    merchantCode: TEST_MERCHANT_CODE,
    amount: 10000,
    datetime,
    apiKey: TEST_API_KEY,
  })
  const expectedMethodSig = crypto
    .createHmac('sha256', TEST_API_KEY)
    .update(`${TEST_MERCHANT_CODE}10000${datetime}`, 'utf8')
    .digest('hex')
  assert.equal(methodSig, expectedMethodSig)

  const orderId = 'AKR-SB-20261204143000-ABCD1234'
  const inquiryV2 = generateInquirySignature({
    merchantCode: TEST_MERCHANT_CODE,
    merchantOrderId: orderId,
    paymentAmount: 10000,
    email: 'tester@akura.my.id',
    paymentMethod: 'BC',
    apiKey: TEST_API_KEY,
    signatureVersion: '2',
  })
  const expectedInquiryV2 = crypto
    .createHmac('sha256', TEST_API_KEY)
    .update(`${TEST_MERCHANT_CODE}${orderId}10000tester@akura.my.idBC`, 'utf8')
    .digest('hex')
  assert.equal(inquiryV2, expectedInquiryV2)

  const inquiryV1 = generateInquirySignature({
    merchantCode: TEST_MERCHANT_CODE,
    merchantOrderId: orderId,
    paymentAmount: 10000,
    email: 'tester@akura.my.id',
    paymentMethod: 'BC',
    apiKey: TEST_API_KEY,
    signatureVersion: '1',
  })
  const expectedInquiryV1 = crypto
    .createHmac('sha256', TEST_API_KEY)
    .update(`${TEST_MERCHANT_CODE}${orderId}10000`, 'utf8')
    .digest('hex')
  assert.equal(inquiryV1, expectedInquiryV1)

  const statusSig = generateTransactionStatusSignature({
    merchantCode: TEST_MERCHANT_CODE,
    merchantOrderId: orderId,
    apiKey: TEST_API_KEY,
  })
  const expectedStatusSig = crypto
    .createHmac('sha256', TEST_API_KEY)
    .update(`${TEST_MERCHANT_CODE}${orderId}`, 'utf8')
    .digest('hex')
  assert.equal(statusSig, expectedStatusSig)

  const jakartaDate = formatDuitkuJakartaDatetime(new Date('2026-12-04T07:30:05.000Z'))
  assert.equal(jakartaDate, '2026-12-04 14:30:05')
})

test('Sandbox order IDs are unique and validated, and configurable test amounts are bounded', () => {
  const id1 = generateSandboxOrderId()
  const id2 = generateSandboxOrderId()
  assert.notEqual(id1, id2)
  assert.equal(isValidSandboxOrderId(id1), true)
  assert.equal(isValidSandboxOrderId('INVALID-ORDER-123'), false)
  assert.equal(isValidSandboxOrderId('../etc/passwd'), false)

  assert.equal(resolveConfiguredSandboxTestAmount(undefined), DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR)
  assert.equal(resolveConfiguredSandboxTestAmount('25000'), 25000)
  assert.equal(resolveConfiguredSandboxTestAmount('500'), DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR)
  assert.equal(resolveConfiguredSandboxTestAmount('not-a-number'), DUITKU_SANDBOX_DEFAULT_TEST_AMOUNT_IDR)
})

test('Duitku callback processor validates HMAC-SHA256 signature, rejects tampered payloads, and handles duplicates idempotently', async () => {
  clearSandboxTransactionStoreForTests()

  const orderId = 'AKR-SB-20261204143500-99AA88BB'
  const reference = 'DXXXXREF99887766'
  const publisherOrderId = 'PUBORDER12345678'

  await saveSandboxTransaction({
    merchantOrderId: orderId,
    productId: 'sandbox_verification_test',
    productName: 'Produk Uji Verifikasi Duitku Sandbox',
    amountIDR: 10000,
    paymentMethod: 'BC',
    paymentMethodName: 'BCA Virtual Account',
    customerName: 'Penguji',
    customerEmail: 'tester@akura.my.id',
    reference,
    paymentUrl: 'https://sandbox.duitku.com/topup/topupdirectv2.aspx?ref=test',
    status: 'pending',
    statusCode: '01',
    statusMessage: 'PENDING',
    createdAtISO: new Date().toISOString(),
    updatedAtISO: new Date().toISOString(),
    verifiedSource: 'inquiry',
    processedCallbackFingerprints: [],
    callbackCount: 0,
  })

  const runtimeConfig = {
    merchantCode: TEST_MERCHANT_CODE,
    apiKey: TEST_API_KEY,
    env: 'sandbox' as const,
    signatureVersion: '2' as const,
    baseUrl: DUITKU_SANDBOX_BASE_URL,
  }

  const validSignature = generateCallbackSignature({
    merchantCode: TEST_MERCHANT_CODE,
    amount: '10000',
    merchantOrderId: orderId,
    reference,
    paymentCode: 'BC',
    resultCode: '00',
    publisherOrderId,
    apiKey: TEST_API_KEY,
    signatureVersion: '2',
  })

  const validPayload = parseDuitkuCallbackFields({
    merchantCode: TEST_MERCHANT_CODE,
    amount: '10000',
    merchantOrderId: orderId,
    productDetail: 'AKURA POS - Produk Uji Verifikasi Duitku Sandbox',
    paymentCode: 'BC',
    resultCode: '00',
    reference,
    publisherOrderId,
    signature: validSignature,
  })

  assert.equal(
    verifyCallbackSignature({
      payload: validPayload,
      apiKey: TEST_API_KEY,
      signatureVersion: '2',
    }),
    true
  )

  const mockVerifier = async () => ({
    ok: true as const,
    data: {
      merchantOrderId: orderId,
      reference,
      amount: '10000',
      fee: '0.00',
      statusCode: '00',
      statusMessage: 'SUCCESS',
      normalizedStatus: 'paid' as const,
    },
  })

  // 1. Tampered signature must be rejected with 403
  const tamperedRes = await processDuitkuSandboxCallback({
    payload: { ...validPayload, signature: '0'.repeat(64) },
    config: runtimeConfig,
    verifyStatusWithDuitku: mockVerifier,
  })
  assert.equal(tamperedRes.httpStatus, 403)
  assert.equal(tamperedRes.body.ok, false)

  // 2. Mismatched merchantCode must be rejected with 403
  const wrongMerchantRes = await processDuitkuSandboxCallback({
    payload: { ...validPayload, merchantCode: 'WRONG_CODE' },
    config: runtimeConfig,
    verifyStatusWithDuitku: mockVerifier,
  })
  assert.equal(wrongMerchantRes.httpStatus, 403)

  // 3. First valid callback updates state to paid (200 OK, duplicate: false)
  const firstRes = await processDuitkuSandboxCallback({
    payload: validPayload,
    config: runtimeConfig,
    verifyStatusWithDuitku: mockVerifier,
  })
  assert.equal(firstRes.httpStatus, 200)
  assert.equal(firstRes.body.ok, true)
  assert.equal(firstRes.body.duplicate, false)
  assert.equal(firstRes.body.status, 'paid')

  // 4. Duplicate callback is acknowledged safely with 200 OK and duplicate: true
  const dupRes = await processDuitkuSandboxCallback({
    payload: validPayload,
    config: runtimeConfig,
    verifyStatusWithDuitku: mockVerifier,
  })
  assert.equal(dupRes.httpStatus, 200)
  assert.equal(dupRes.body.ok, true)
  assert.equal(dupRes.body.duplicate, true)
  assert.equal(dupRes.record?.callbackCount, 1)

  // 5. Cross-check disagrees with callback (Duitku says still pending): must NOT mark paid
  clearSandboxTransactionStoreForTests()
  const mismatchStatusRes = await processDuitkuSandboxCallback({
    payload: validPayload,
    config: runtimeConfig,
    verifyStatusWithDuitku: async () => ({
      ok: true as const,
      data: {
        merchantOrderId: orderId,
        reference,
        amount: '10000',
        fee: '0.00',
        statusCode: '01',
        statusMessage: 'PENDING',
        normalizedStatus: 'pending' as const,
      },
    }),
  })
  assert.equal(mismatchStatusRes.httpStatus, 200)
  assert.equal(mismatchStatusRes.body.status, 'pending')
})

test('Client components never reference server-only Duitku secret credentials or production endpoints', () => {
  const rootDir = process.cwd()
  const filesToScan = [
    'components/akura/sandbox-payment-view.tsx',
    'components/scenes/business-contact-scene.tsx',
    'components/akura/footer.tsx',
    'config/duitku-sandbox.ts',
    'lib/duitku.ts',
  ]

  for (const rel of filesToScan) {
    const content = fs.readFileSync(path.join(rootDir, rel), 'utf8')
    assert.ok(
      !content.includes('passport.duitku.com'),
      `${rel} must never reference Duitku production passport endpoint`
    )
    assert.ok(
      !content.includes('api-prod.duitku.com'),
      `${rel} must never reference Duitku production API endpoint`
    )
    assert.ok(
      !content.includes('NEXT_PUBLIC_DUITKU_API_KEY'),
      `${rel} must never expose Duitku API key via NEXT_PUBLIC_`
    )
    assert.ok(
      !content.includes('NEXT_PUBLIC_DUITKU_MERCHANT_CODE'),
      `${rel} must never expose Duitku merchant code via NEXT_PUBLIC_`
    )
  }

  // Client view must never read DUITKU_API_KEY or DUITKU_MERCHANT_CODE directly
  const clientView = fs.readFileSync(
    path.join(rootDir, 'components/akura/sandbox-payment-view.tsx'),
    'utf8'
  )
  assert.ok(!clientView.includes('process.env.DUITKU_API_KEY'))
  assert.ok(!clientView.includes('process.env.DUITKU_MERCHANT_CODE'))
})

test('Business operational address and developer entity are surfaced cleanly in brandConfig and SEO schemas', async () => {
  assert.equal(brandConfig.businessInfo.brandLabel, 'AKURA')
  assert.equal(brandConfig.businessInfo.productLabel, 'AKURA POS')
  assert.equal(brandConfig.businessInfo.isAddressPlaceholder, false)
  assert.equal(brandConfig.creator.name, 'Akbar Riansyah')
  assert.ok(brandConfig.businessInfo.operationalAddress.length > 0)
  if (!process.env.NEXT_PUBLIC_AKURA_BUSINESS_ADDRESS) {
    assert.equal(brandConfig.businessInfo.operationalAddress, DEFAULT_OPERATIONAL_ADDRESS)
  }

  const seo = await import('../lib/seo.ts')
  const founder = seo.buildFounderSchema()
  const org = seo.buildOrganizationSchema()
  assert.equal(founder['@type'], 'Person')
  assert.equal(founder.name, 'Akbar Riansyah')
  assert.equal(org.founder['@id'], founder['@id'])
})
