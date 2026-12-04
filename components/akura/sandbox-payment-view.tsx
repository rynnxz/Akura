'use client'

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  ExternalLink,
  FlaskConical,
  Loader2,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react'
import { brandConfig } from '@/config/brand'
import {
  duitkuReferenceSandboxMethods,
  getResolvedSandboxProducts,
  type SandboxPaymentMethodOption,
  type SandboxTestProduct,
} from '@/config/duitku-sandbox'
import { formatIDR } from '@/content/pricing'
import { useLanguage } from '@/lib/language-context'

interface SandboxPaymentViewProps {
  initialOrderId?: string
  initialResultCode?: string
  initialReference?: string
}

interface ResolvedSandboxProduct extends SandboxTestProduct {
  amountIDR: number
}

interface MethodsApiResponse {
  ok: boolean
  configured: boolean
  reason?: string
  message?: string
  environment: 'sandbox'
  sandboxEndpoint?: string
  products?: ResolvedSandboxProduct[]
  methods?: SandboxPaymentMethodOption[]
  methodsSource?: 'duitku_sandbox' | 'reference'
}

interface CreateOrderApiResponse {
  ok: boolean
  reason?: string
  field?: string
  message?: string
  merchantOrderId?: string
  reference?: string
  paymentUrl?: string
  amountIDR?: number
  paymentMethod?: string
  vaNumber?: string
  qrString?: string
  status?: 'pending'
}

interface StatusApiResponse {
  ok: boolean
  reason?: string
  message?: string
  environment?: 'sandbox'
  verifiedByServer?: boolean
  merchantOrderId?: string
  reference?: string
  amountIDR?: number
  fee?: string
  status?: 'paid' | 'pending' | 'failed'
  statusCode?: string
  statusMessage?: string
  paymentMethod?: string
  paymentMethodName?: string
  productName?: string
  paymentUrl?: string
  vaNumber?: string
  updatedAtISO?: string
  callbackReceived?: boolean
}

const DEFAULT_PRODUCTS: ResolvedSandboxProduct[] = getResolvedSandboxProducts()

export function SandboxPaymentView({
  initialOrderId = '',
  initialResultCode = '',
  initialReference = '',
}: SandboxPaymentViewProps) {
  const { t, pick, language } = useLanguage()

  const [products, setProducts] = useState<ResolvedSandboxProduct[]>(DEFAULT_PRODUCTS)
  const [selectedProductId, setSelectedProductId] =
    useState<SandboxTestProduct['id']>('sandbox_verification_test')
  const [methods, setMethods] = useState<SandboxPaymentMethodOption[]>(duitkuReferenceSandboxMethods)
  const [methodsSource, setMethodsSource] = useState<'duitku_sandbox' | 'reference'>('reference')
  const [selectedMethodCode, setSelectedMethodCode] = useState<string>('BC')
  const [configured, setConfigured] = useState<boolean>(false)
  const [configMessage, setConfigMessage] = useState<string>('')
  const [loadingMethods, setLoadingMethods] = useState<boolean>(true)
  const [methodsError, setMethodsError] = useState<string>('')

  const [customerName, setCustomerName] = useState<string>('')
  const [customerEmail, setCustomerEmail] = useState<string>('')
  const [phoneNumber, setPhoneNumber] = useState<string>('')
  const [touched, setTouched] = useState<{ name: boolean; email: boolean }>({
    name: false,
    email: false,
  })
  const [formError, setFormError] = useState<string>('')
  const [liveAnnouncement, setLiveAnnouncement] = useState<string>('')

  const [creating, setCreating] = useState<boolean>(false)
  const [redirectPendingUrl, setRedirectPendingUrl] = useState<string>('')
  const [activeOrderId, setActiveOrderId] = useState<string>(initialOrderId)
  const [statusLoading, setStatusLoading] = useState<boolean>(Boolean(initialOrderId))
  const [statusError, setStatusError] = useState<string>('')
  const [verifiedOrder, setVerifiedOrder] = useState<StatusApiResponse | null>(null)
  const [refreshCooldown, setRefreshCooldown] = useState<number>(0)

  const nameInputRef = useRef<HTMLInputElement | null>(null)
  const emailInputRef = useRef<HTMLInputElement | null>(null)

  const selectedProduct =
    products.find((item) => item.id === selectedProductId) ?? products[0]
  const selectedMethod =
    methods.find((item) => item.paymentMethod === selectedMethodCode) ?? methods[0]

  const nameError =
    touched.name && customerName.trim().length < 2
      ? language === 'en'
        ? 'Enter a tester name (at least 2 characters).'
        : 'Isi nama penguji minimal 2 karakter.'
      : ''

  const emailTrimmed = customerEmail.trim()
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)
  const emailError =
    touched.email && !emailValid
      ? language === 'en'
        ? 'Enter a valid email address.'
        : 'Masukkan alamat email yang valid.'
      : ''

  const applyMethodsData = useCallback(
    (data: MethodsApiResponse, ok: boolean) => {
      if (Array.isArray(data.products) && data.products.length > 0) {
        setProducts(data.products)
      }
      if (Array.isArray(data.methods) && data.methods.length > 0) {
        setMethods(data.methods)
        setSelectedMethodCode((prev) =>
          data.methods?.some((m) => m.paymentMethod === prev)
            ? prev
            : data.methods?.[0]?.paymentMethod ?? 'BC'
        )
      }
      setMethodsSource(data.methodsSource ?? 'reference')
      setConfigured(Boolean(data.configured))
      setConfigMessage(data.message ?? '')
      setMethodsError(
        !ok && data.configured
          ? data.message || 'Gagal memuat metode pembayaran dari Duitku Sandbox.'
          : ''
      )
    },
    []
  )

  const handleReloadPaymentMethods = (productId: SandboxTestProduct['id']) => {
    setLoadingMethods(true)
    setMethodsError('')
    fetch(`/api/payments/duitku/methods?productId=${encodeURIComponent(productId)}`, {
      cache: 'no-store',
    })
      .then(async (response) => {
        const data = (await response.json()) as MethodsApiResponse
        applyMethodsData(data, response.ok)
      })
      .catch(() => {
        setMethodsError(
          language === 'en'
            ? 'Could not reach the payment methods endpoint. Please try reloading.'
            : 'Gagal terhubung ke endpoint metode pembayaran. Coba muat ulang.'
        )
      })
      .finally(() => {
        setLoadingMethods(false)
      })
  }

  const applyStatusResponse = useCallback(
    (data: StatusApiResponse, ok: boolean) => {
      if (!ok || !data.ok) {
        setStatusError(
          data.message ||
            (language === 'en'
              ? 'Could not verify transaction status on the server.'
              : 'Gagal memverifikasi status transaksi di server.')
        )
        setVerifiedOrder(null)
        return
      }
      setStatusError('')
      setVerifiedOrder(data)
    },
    [language]
  )

  useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/payments/duitku/methods?productId=${encodeURIComponent(selectedProductId)}`, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = (await response.json()) as MethodsApiResponse
        if (controller.signal.aborted) return
        applyMethodsData(data, response.ok)
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setMethodsError(
          language === 'en'
            ? 'Could not reach the payment methods endpoint. Please try reloading.'
            : 'Gagal terhubung ke endpoint metode pembayaran. Coba muat ulang.'
        )
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoadingMethods(false)
        }
      })
    return () => controller.abort()
  }, [selectedProductId, applyMethodsData, language])

  useEffect(() => {
    if (!initialOrderId) return
    const controller = new AbortController()
    fetch(`/api/payments/duitku/status?merchantOrderId=${encodeURIComponent(initialOrderId)}`, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(async (response) => {
        const data = (await response.json()) as StatusApiResponse
        if (controller.signal.aborted) return
        applyStatusResponse(data, response.ok)
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return
        setStatusError(
          language === 'en'
            ? 'Network error while verifying transaction status.'
            : 'Gangguan jaringan saat memverifikasi status transaksi.'
        )
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setStatusLoading(false)
        }
      })
    return () => controller.abort()
  }, [initialOrderId, applyStatusResponse, language])

  useEffect(() => {
    if (refreshCooldown <= 0) return
    const timer = window.setTimeout(() => setRefreshCooldown((c) => Math.max(0, c - 1)), 1000)
    return () => window.clearTimeout(timer)
  }, [refreshCooldown])

  const handleManualStatusRefresh = () => {
    if (!activeOrderId || statusLoading || refreshCooldown > 0) return
    setRefreshCooldown(5)
    setStatusLoading(true)
    setStatusError('')
    fetch(`/api/payments/duitku/status?merchantOrderId=${encodeURIComponent(activeOrderId)}`, {
      cache: 'no-store',
    })
      .then(async (response) => {
        const data = (await response.json()) as StatusApiResponse
        applyStatusResponse(data, response.ok)
      })
      .catch(() => {
        setStatusError(
          language === 'en'
            ? 'Network error while verifying transaction status.'
            : 'Gangguan jaringan saat memverifikasi status transaksi.'
        )
      })
      .finally(() => {
        setStatusLoading(false)
      })
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormError('')
    setTouched({ name: true, email: true })

    if (customerName.trim().length < 2) {
      const msg =
        language === 'en'
          ? 'Tester Full Name: enter at least 2 characters.'
          : 'Nama Lengkap Penguji: isi minimal 2 karakter.'
      setLiveAnnouncement(msg)
      nameInputRef.current?.focus()
      return
    }

    if (!emailValid) {
      const msg =
        language === 'en'
          ? 'Tester Email: enter a valid email address.'
          : 'Email Penguji: masukkan alamat email yang valid.'
      setLiveAnnouncement(msg)
      emailInputRef.current?.focus()
      return
    }

    if (!configured) {
      setFormError(t('sandbox.unconfiguredBody'))
      setLiveAnnouncement(t('sandbox.unconfiguredTitle'))
      return
    }

    setCreating(true)
    try {
      const response = await fetch('/api/payments/duitku/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: selectedProduct.id,
          paymentMethod: selectedMethod?.paymentMethod ?? selectedMethodCode,
          paymentMethodName: selectedMethod?.paymentName,
          customerName: customerName.trim(),
          customerEmail: emailTrimmed,
          phoneNumber: phoneNumber.trim(),
        }),
      })

      const data = (await response.json()) as CreateOrderApiResponse
      if (!response.ok || !data.ok || !data.paymentUrl || !data.merchantOrderId) {
        const errMsg =
          data.message ||
          (language === 'en'
            ? 'Failed to create Duitku Sandbox transaction.'
            : 'Gagal membuat transaksi Duitku Sandbox.')
        setFormError(errMsg)
        setLiveAnnouncement(errMsg)
        return
      }

      setActiveOrderId(data.merchantOrderId)
      setRedirectPendingUrl(data.paymentUrl)
      setLiveAnnouncement(
        language === 'en'
          ? 'Sandbox transaction created. Redirecting to Duitku Sandbox payment page.'
          : 'Transaksi Sandbox dibuat. Mengarahkan ke halaman pembayaran Duitku Sandbox.'
      )

      // Redirect visitor to Duitku Sandbox hosted payment page
      window.location.assign(data.paymentUrl)
    } catch {
      const errMsg =
        language === 'en'
          ? 'Network error while creating transaction.'
          : 'Gangguan jaringan saat membuat transaksi.'
      setFormError(errMsg)
      setLiveAnnouncement(errMsg)
    } finally {
      setCreating(false)
    }
  }

  const parsedFee = Number.parseInt(selectedMethod?.totalFee ?? '0', 10)
  const feeIDR = Number.isFinite(parsedFee) && parsedFee > 0 ? parsedFee : 0
  const grandTotalIDR = selectedProduct.amountIDR + feeIDR

  const resetToNewOrder = () => {
    setActiveOrderId('')
    setVerifiedOrder(null)
    setStatusError('')
    setRedirectPendingUrl('')
    setFormError('')
    if (typeof window !== 'undefined' && window.location.search) {
      window.history.replaceState({}, '', '/sandbox-payment')
    }
  }

  return (
    <div className="space-y-8">
      {/* Polite Live Region for Accessible Form & Status Announcements */}
      <div aria-live="polite" className="sr-only">
        {liveAnnouncement}
      </div>

      {/* Header */}
      <header className="border-b-2 border-border-strong pb-6">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 text-xs font-extrabold text-primary underline underline-offset-4"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          <span>{t('licensePage.backHome')}</span>
        </Link>

        <div className="mt-3 flex flex-wrap items-center gap-3">
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {t('sandbox.pageTitle')}
          </h1>
          <span className="ink-stamp text-xs text-primary">
            {t('contact.sandboxCardBadge')}
          </span>
        </div>

        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t('sandbox.pageSubtitle')}
        </p>

        {/* Sandbox-Only Notice Banner */}
        <div
          role="note"
          className="mt-5 flex items-start gap-3 border-2 border-border-strong bg-secondary/70 p-4 text-xs sm:text-sm"
        >
          <FlaskConical className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <p className="font-extrabold text-foreground">{t('sandbox.bannerTitle')}</p>
            <p className="mt-1 leading-relaxed text-muted-foreground">{t('sandbox.bannerBody')}</p>
          </div>
        </div>
      </header>

      {/* Server-Verified Status Panel (Shown after returnUrl redirect or after creating an order) */}
      {(activeOrderId || redirectPendingUrl) && (
        <section
          aria-labelledby="sandbox-status-heading"
          className="receipt-surface p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-border-strong pb-4">
            <div>
              <p className="font-tabular text-xs font-bold uppercase text-muted-foreground">
                Order ID: {activeOrderId}
              </p>
              <h2
                id="sandbox-status-heading"
                className="mt-1 font-display text-xl font-extrabold text-foreground"
              >
                {statusLoading
                  ? t('sandbox.checkingStatusBtn')
                  : verifiedOrder?.status === 'paid'
                    ? t('sandbox.statusPaidTitle')
                    : verifiedOrder?.status === 'failed'
                      ? t('sandbox.statusFailedTitle')
                      : t('sandbox.statusPendingTitle')}
              </h2>
            </div>

            {!statusLoading && verifiedOrder && (
              <span
                className={`ink-stamp text-xs ${
                  verifiedOrder.status === 'paid'
                    ? 'text-success'
                    : verifiedOrder.status === 'failed'
                      ? 'text-destructive'
                      : 'text-warning'
                }`}
              >
                {verifiedOrder.status === 'paid'
                  ? 'PAID (00)'
                  : verifiedOrder.status === 'failed'
                    ? `FAILED (${verifiedOrder.statusCode ?? '02'})`
                    : `PENDING (${verifiedOrder.statusCode ?? '01'})`}
              </span>
            )}
          </div>

          {statusLoading && (
            <div role="status" className="mt-5 flex items-center gap-3 text-sm font-bold text-foreground">
              <Loader2 className="size-5 animate-spin text-primary" aria-hidden="true" />
              <span>{t('sandbox.checkingStatusBtn')}</span>
            </div>
          )}

          {!statusLoading && statusError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 border-2 border-destructive bg-destructive/10 p-4 text-sm font-bold text-destructive"
            >
              <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
              <div>
                <p>{statusError}</p>
                {initialResultCode && (
                  <p className="mt-1 text-xs font-medium text-foreground">
                    Redirect query hint: resultCode={initialResultCode}
                    {initialReference ? `, reference=${initialReference}` : ''}.{' '}
                    {t('sandbox.serverVerificationNote')}
                  </p>
                )}
              </div>
            </div>
          )}

          {!statusLoading && verifiedOrder && (
            <div className="mt-5 space-y-5">
              <div className="flex items-start gap-3">
                {verifiedOrder.status === 'paid' ? (
                  <CheckCircle2 className="mt-0.5 size-6 shrink-0 text-success" aria-hidden="true" />
                ) : verifiedOrder.status === 'failed' ? (
                  <XCircle className="mt-0.5 size-6 shrink-0 text-destructive" aria-hidden="true" />
                ) : (
                  <Clock className="mt-0.5 size-6 shrink-0 text-warning" aria-hidden="true" />
                )}
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {verifiedOrder.status === 'paid'
                    ? t('sandbox.statusPaidBody')
                    : verifiedOrder.status === 'failed'
                      ? t('sandbox.statusFailedBody')
                      : t('sandbox.statusPendingBody')}
                </p>
              </div>

              <dl className="grid gap-3 border-y-2 border-dashed border-border py-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <dt className="font-tabular font-bold uppercase text-muted-foreground">
                    Merchant Order ID
                  </dt>
                  <dd className="mt-0.5 font-tabular font-extrabold text-foreground">
                    {verifiedOrder.merchantOrderId}
                  </dd>
                </div>
                <div>
                  <dt className="font-tabular font-bold uppercase text-muted-foreground">
                    Duitku Reference
                  </dt>
                  <dd className="mt-0.5 font-tabular font-extrabold text-foreground">
                    {verifiedOrder.reference || initialReference || '-'}
                  </dd>
                </div>
                <div>
                  <dt className="font-tabular font-bold uppercase text-muted-foreground">
                    Nominal (IDR)
                  </dt>
                  <dd className="mt-0.5 font-tabular font-extrabold text-foreground">
                    {formatIDR(verifiedOrder.amountIDR ?? 0)}
                  </dd>
                </div>
                <div>
                  <dt className="font-tabular font-bold uppercase text-muted-foreground">
                    Status Server Duitku
                  </dt>
                  <dd className="mt-0.5 font-tabular font-extrabold text-foreground">
                    {verifiedOrder.statusCode} ({verifiedOrder.statusMessage || verifiedOrder.status})
                  </dd>
                </div>
                <div>
                  <dt className="font-tabular font-bold uppercase text-muted-foreground">
                    Callback Server
                  </dt>
                  <dd className="mt-0.5 font-tabular font-bold text-foreground">
                    {verifiedOrder.callbackReceived ? 'Sudah diterima & tervalidasi' : 'Diverifikasi via Check Transaction API'}
                  </dd>
                </div>
                {verifiedOrder.vaNumber && (
                  <div>
                    <dt className="font-tabular font-bold uppercase text-muted-foreground">
                      Nomor Virtual Account Sandbox
                    </dt>
                    <dd className="mt-0.5 font-tabular font-extrabold text-foreground">
                      {verifiedOrder.vaNumber}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            {(redirectPendingUrl || verifiedOrder?.paymentUrl) &&
              verifiedOrder?.status !== 'paid' && (
                <a
                  href={redirectPendingUrl || verifiedOrder?.paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-extrabold"
                >
                  <span>{t('sandbox.openPaymentUrlBtn')}</span>
                  <ExternalLink className="size-4" aria-hidden="true" />
                </a>
              )}

            {activeOrderId && (
              <button
                type="button"
                onClick={handleManualStatusRefresh}
                disabled={statusLoading || refreshCooldown > 0}
                className="inline-flex min-h-11 items-center gap-2 border-2 border-border-strong bg-card px-4 py-2 text-xs font-extrabold text-foreground transition-colors hover:bg-secondary disabled:opacity-60"
              >
                <RefreshCw
                  className={`size-4 ${statusLoading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>
                  {refreshCooldown > 0
                    ? `${t('sandbox.checkStatusBtn')} (${refreshCooldown}s)`
                    : t('sandbox.checkStatusBtn')}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={resetToNewOrder}
              className="inline-flex min-h-11 items-center border-2 border-border-strong bg-secondary px-4 py-2 text-xs font-extrabold text-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              {t('sandbox.newTestBtn')}
            </button>
          </div>
        </section>
      )}

      {/* Unconfigured Credentials Alert */}
      {!loadingMethods && !configured && (
        <div
          role="alert"
          className="flex items-start gap-3 border-2 border-border-strong bg-accent p-4 text-xs text-accent-foreground sm:text-sm"
        >
          <AlertCircle className="mt-0.5 size-5 shrink-0 text-[#5B21B6]" aria-hidden="true" />
          <div>
            <p className="font-extrabold">{t('sandbox.unconfiguredTitle')}</p>
            <p className="mt-1 leading-relaxed">
              {configMessage || t('sandbox.unconfiguredBody')}
            </p>
          </div>
        </div>
      )}

      {/* Main Payment Testing Grid */}
      <div className="grid items-start gap-8 lg:grid-cols-12">
        {/* Left Form Column (7 cols) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="sandbox-form-heading"
          className="space-y-6 lg:col-span-7"
        >
          <h2 id="sandbox-form-heading" className="sr-only">
            {t('sandbox.pageTitle')}
          </h2>

          {/* Step 1: Test Product Selection */}
          <fieldset className="receipt-surface p-5 sm:p-6">
            <legend className="font-display text-base font-extrabold text-foreground">
              {t('sandbox.stepProduct')}
            </legend>

            <div className="mt-4 space-y-3">
              {products.map((product) => {
                const isSelected = product.id === selectedProduct.id
                const radioId = `sandbox-product-${product.id}`
                return (
                  <label
                    key={product.id}
                    htmlFor={radioId}
                    className={`flex cursor-pointer items-start gap-3 border-2 p-4 transition-colors ${
                      isSelected
                        ? 'border-primary bg-secondary/70'
                        : 'border-border-strong bg-card hover:bg-secondary/40'
                    }`}
                  >
                    <input
                      id={radioId}
                      type="radio"
                      name="sandboxProduct"
                      value={product.id}
                      checked={isSelected}
                      onChange={() => {
                        setLoadingMethods(true)
                        setMethodsError('')
                        setSelectedProductId(product.id)
                      }}
                      className="mt-1 size-4 accent-[var(--primary)]"
                    />
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-display text-sm font-extrabold text-foreground sm:text-base">
                          {pick(product.name)}
                        </span>
                        <span className="stabilo-highlight font-tabular text-base font-extrabold">
                          {formatIDR(product.amountIDR)}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        {pick(product.description)}
                      </p>
                      <p className="mt-1.5 font-tabular text-[11px] font-bold text-foreground">
                        {pick(product.sandboxNotice)}
                      </p>
                    </div>
                  </label>
                )
              })}
            </div>
          </fieldset>

          {/* Step 2: Payment Method Selection */}
          <fieldset className="receipt-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <legend className="font-display text-base font-extrabold text-foreground">
                {t('sandbox.stepMethod')}
              </legend>
              <button
                type="button"
                onClick={() => handleReloadPaymentMethods(selectedProduct.id)}
                disabled={loadingMethods}
                className="inline-flex min-h-9 items-center gap-1.5 border border-border-strong bg-card px-2.5 py-1 font-tabular text-[11px] font-extrabold text-foreground hover:bg-secondary disabled:opacity-60"
              >
                <RefreshCw
                  className={`size-3.5 ${loadingMethods ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{t('sandbox.refreshMethods')}</span>
              </button>
            </div>

            {loadingMethods ? (
              <div role="status" className="mt-4 flex items-center gap-2.5 py-4 text-xs font-bold text-muted-foreground">
                <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
                <span>{t('sandbox.loadingMethods')}</span>
              </div>
            ) : (
              <>
                {methodsError && (
                  <div
                    role="alert"
                    className="mt-3 flex items-start gap-2 border-2 border-destructive bg-destructive/10 p-3 text-xs font-bold text-destructive"
                  >
                    <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{methodsError}</span>
                  </div>
                )}

                <p className="mt-2 font-tabular text-[11px] font-bold text-muted-foreground">
                  {methodsSource === 'duitku_sandbox'
                    ? 'Sumber metode: Live Duitku Sandbox API (getpaymentmethod)'
                    : 'Daftar referensi metode Sandbox (menunggu konfigurasi kredensial server)'}
                </p>

                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {methods.map((method) => {
                    const isSelected = method.paymentMethod === selectedMethodCode
                    const radioId = `sandbox-method-${method.paymentMethod}`
                    const methodFeeNum = Number.parseInt(method.totalFee || '0', 10)
                    return (
                      <label
                        key={method.paymentMethod}
                        htmlFor={radioId}
                        className={`flex min-h-14 cursor-pointer items-center gap-3 border-2 px-3.5 py-2.5 transition-colors ${
                          isSelected
                            ? 'border-primary bg-secondary'
                            : 'border-border-strong bg-card hover:bg-secondary/40'
                        }`}
                      >
                        <input
                          id={radioId}
                          type="radio"
                          name="paymentMethod"
                          value={method.paymentMethod}
                          checked={isSelected}
                          onChange={() => setSelectedMethodCode(method.paymentMethod)}
                          className="size-4 shrink-0 accent-[var(--primary)]"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-extrabold text-foreground">
                              {method.paymentName}
                            </span>
                            <span className="shrink-0 border border-border-strong bg-background px-1.5 py-0.5 font-tabular text-[10px] font-extrabold text-foreground">
                              {method.paymentMethod}
                            </span>
                          </div>
                          <span className="mt-0.5 block font-tabular text-[11px] text-muted-foreground">
                            Biaya: {methodFeeNum > 0 ? formatIDR(methodFeeNum) : 'Rp0'}
                          </span>
                        </div>
                      </label>
                    )
                  })}
                </div>
              </>
            )}
          </fieldset>

          {/* Step 3: Tester Customer Details */}
          <fieldset className="receipt-surface p-5 sm:p-6">
            <legend className="font-display text-base font-extrabold text-foreground">
              {t('sandbox.stepCustomer')}
            </legend>

            {formError && (
              <div
                role="alert"
                className="mt-3 flex items-start gap-2 border-2 border-destructive bg-destructive/10 p-3 text-xs font-bold text-destructive"
              >
                <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{formError}</span>
              </div>
            )}

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="sandbox-customer-name"
                  className="block text-xs font-extrabold text-foreground"
                >
                  {t('sandbox.nameLabel')} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={nameInputRef}
                  id="sandbox-customer-name"
                  name="customerName"
                  type="text"
                  required
                  minLength={2}
                  maxLength={40}
                  autoComplete="name"
                  placeholder={t('sandbox.namePlaceholder')}
                  value={customerName}
                  aria-invalid={nameError ? 'true' : 'false'}
                  aria-describedby={nameError ? 'sandbox-name-error' : undefined}
                  onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="mt-1 block min-h-12 w-full border-2 border-border-strong bg-background px-3 py-2 text-base font-medium text-foreground placeholder:text-muted-foreground/70"
                />
                {nameError && (
                  <p id="sandbox-name-error" className="mt-1 text-xs font-bold text-destructive">
                    {nameError}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="sandbox-customer-email"
                  className="block text-xs font-extrabold text-foreground"
                >
                  {t('sandbox.emailLabel')} <span aria-hidden="true">*</span>
                </label>
                <input
                  ref={emailInputRef}
                  id="sandbox-customer-email"
                  name="customerEmail"
                  type="email"
                  required
                  maxLength={120}
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder={t('sandbox.emailPlaceholder')}
                  value={customerEmail}
                  aria-invalid={emailError ? 'true' : 'false'}
                  aria-describedby={emailError ? 'sandbox-email-error' : undefined}
                  onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="mt-1 block min-h-12 w-full border-2 border-border-strong bg-background px-3 py-2 text-base font-medium text-foreground placeholder:text-muted-foreground/70"
                />
                {emailError && (
                  <p id="sandbox-email-error" className="mt-1 text-xs font-bold text-destructive">
                    {emailError}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="sandbox-customer-phone"
                  className="block text-xs font-extrabold text-foreground"
                >
                  {t('sandbox.phoneLabel')}
                </label>
                <input
                  id="sandbox-customer-phone"
                  name="phoneNumber"
                  type="tel"
                  inputMode="tel"
                  maxLength={25}
                  autoComplete="tel"
                  placeholder={t('sandbox.phonePlaceholder')}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="mt-1 block min-h-12 w-full border-2 border-border-strong bg-background px-3 py-2 font-tabular text-base font-medium text-foreground placeholder:text-muted-foreground/70"
                />
              </div>
            </div>

            <div className="mt-6">
              <button
                type="submit"
                disabled={creating || loadingMethods || !configured}
                className="btn-primary-stamp inline-flex min-h-12 w-full items-center justify-center gap-2 px-5 py-3 text-sm font-extrabold disabled:opacity-60"
              >
                {creating ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    <span>{t('sandbox.creatingButton')}</span>
                  </>
                ) : (
                  <span>
                    {t('sandbox.payButton')} ({formatIDR(grandTotalIDR)})
                  </span>
                )}
              </button>
            </div>
          </fieldset>
        </form>

        {/* Right Receipt Summary Column (5 cols) */}
        <aside className="space-y-5 lg:col-span-5">
          <div className="receipt-ticket receipt-zigzag-bottom p-6">
            <div className="flex items-center justify-between gap-2 border-b-2 border-border-strong pb-3">
              <div>
                <p className="font-tabular text-[11px] font-bold uppercase text-muted-foreground">
                  Ringkasan Uji Transaksi
                </p>
                <h3 className="font-display text-lg font-extrabold text-foreground">
                  {brandConfig.businessInfo.brandLabel} ({brandConfig.productName})
                </h3>
              </div>
              <span className="ink-stamp text-[10px] text-primary">SANDBOX</span>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Lingkungan</dt>
                <dd className="font-tabular font-extrabold text-foreground">Duitku Sandbox</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Endpoint API</dt>
                <dd className="font-tabular font-bold text-foreground">sandbox.duitku.com/webapi</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Produk Uji</dt>
                <dd className="text-right font-bold text-foreground">
                  {pick(selectedProduct.shortLabel)}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Metode Terpilih</dt>
                <dd className="text-right font-tabular font-bold text-foreground">
                  {selectedMethod
                    ? `${selectedMethod.paymentName} (${selectedMethod.paymentMethod})`
                    : selectedMethodCode}
                </dd>
              </div>

              <div className="receipt-perforation pt-3">
                <div className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">Nominal Produk</dt>
                  <dd className="font-tabular font-bold text-foreground">
                    {formatIDR(selectedProduct.amountIDR)}
                  </dd>
                </div>
                <div className="mt-1.5 flex justify-between gap-3">
                  <dt className="text-muted-foreground">Biaya Metode Sandbox</dt>
                  <dd className="font-tabular font-bold text-foreground">{formatIDR(feeIDR)}</dd>
                </div>
              </div>

              <div className="receipt-perforation-strong flex items-baseline justify-between gap-3 pt-3">
                <dt className="font-display text-sm font-extrabold text-foreground">
                  Total Uji (IDR)
                </dt>
                <dd className="stabilo-highlight font-tabular text-xl font-extrabold">
                  {formatIDR(grandTotalIDR)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="receipt-surface p-5 text-xs leading-relaxed text-muted-foreground">
            <div className="flex items-center gap-2 font-display text-sm font-extrabold text-foreground">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
              <span>Verifikasi Keamanan Server-Side</span>
            </div>
            <p className="mt-2">{t('sandbox.serverVerificationNote')}</p>
            <ul className="mt-3 space-y-1.5 font-tabular text-[11px] text-foreground">
              <li>• Signature: HMAC-SHA256 (Standar Duitku API V2)</li>
              <li>• Callback: POST /api/payments/duitku/callback</li>
              <li>• Cek Status: GET /api/payments/duitku/status</li>
              <li>• Kredensial disimpan khusus di server environment</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
