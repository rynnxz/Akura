import { NextResponse } from 'next/server'
import {
  duitkuReferenceSandboxMethods,
  getResolvedSandboxProducts,
} from '@/config/duitku-sandbox'
import {
  DUITKU_SANDBOX_BASE_URL,
  fetchDuitkuSandboxPaymentMethods,
  getDuitkuSandboxConfig,
} from '@/lib/duitku'

export const dynamic = 'force-dynamic'

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, max-age=0',
}

export async function GET(request: Request) {
  const url = new URL(request.url)
  const requestedProductId = url.searchParams.get('productId') ?? 'sandbox_verification_test'
  const products = getResolvedSandboxProducts(process.env.DUITKU_SANDBOX_TEST_AMOUNT)
  const selectedProduct =
    products.find((item) => item.id === requestedProductId) ?? products[0]

  const configResult = getDuitkuSandboxConfig()

  if (!configResult.ok) {
    const httpStatus = configResult.reason === 'production_blocked' ? 403 : 200
    return NextResponse.json(
      {
        ok: configResult.reason !== 'production_blocked',
        configured: false,
        reason: configResult.reason,
        message: configResult.message,
        environment: 'sandbox',
        sandboxEndpoint: DUITKU_SANDBOX_BASE_URL,
        products,
        selectedProductId: selectedProduct.id,
        methods: duitkuReferenceSandboxMethods,
        methodsSource: 'reference',
      },
      { status: httpStatus, headers: NO_STORE_HEADERS }
    )
  }

  const methodsResult = await fetchDuitkuSandboxPaymentMethods(
    configResult.config,
    selectedProduct.amountIDR
  )

  if (!methodsResult.ok) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        reason: 'upstream_error',
        message: methodsResult.error,
        environment: 'sandbox',
        sandboxEndpoint: DUITKU_SANDBOX_BASE_URL,
        products,
        selectedProductId: selectedProduct.id,
        methods: duitkuReferenceSandboxMethods,
        methodsSource: 'reference',
      },
      { status: 502, headers: NO_STORE_HEADERS }
    )
  }

  return NextResponse.json(
    {
      ok: true,
      configured: true,
      environment: 'sandbox',
      sandboxEndpoint: DUITKU_SANDBOX_BASE_URL,
      signatureVersion: configResult.config.signatureVersion,
      products,
      selectedProductId: selectedProduct.id,
      methods: methodsResult.methods,
      methodsSource: 'duitku_sandbox',
    },
    { status: 200, headers: NO_STORE_HEADERS }
  )
}
