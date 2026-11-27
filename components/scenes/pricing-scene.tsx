'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { LazyMotion, domAnimation, m } from 'motion/react'
import {
  pricingConfig,
  getProPeriodSummary,
  formatIDR,
  type ProPeriodId,
  type PackageStatus,
} from '@/content/pricing'
import { landingPricingCards } from '@/content/features'
import { useLanguage } from '@/lib/language-context'
import { track } from '@/lib/analytics'

const proPeriodOrder: ProPeriodId[] = ['monthly', 'sixMonths', 'yearly']

export function PricingScene() {
  const { t, pick } = useLanguage()
  const [selectedPeriod, setSelectedPeriod] = useState<ProPeriodId>(
    pricingConfig.tiers.pro.highlightedPeriod
  )
  const activeProSummary = getProPeriodSummary(selectedPeriod)
  const [displayProPrice, setDisplayProPrice] = useState(activeProSummary.priceIDR)
  const latestDisplayPriceRef = useRef(activeProSummary.priceIDR)

  useEffect(() => {
    const target = activeProSummary.priceIDR
    const startVal = latestDisplayPriceRef.current
    if (startVal === target) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) {
      const rafImmediate = window.requestAnimationFrame(() => {
        latestDisplayPriceRef.current = target
        setDisplayProPrice(target)
      })
      return () => window.cancelAnimationFrame(rafImmediate)
    }

    let rafId = 0
    const startTime = performance.now()
    const durationMs = 240

    const step = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      const nextVal = Math.round(startVal + (target - startVal) * eased)
      latestDisplayPriceRef.current = nextVal
      setDisplayProPrice(nextVal)
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step)
      }
    }

    rafId = window.requestAnimationFrame(step)
    return () => window.cancelAnimationFrame(rafId)
  }, [activeProSummary.priceIDR])

  const freeTier = pricingConfig.tiers.free
  const proTier = pricingConfig.tiers.pro
  const licenseTier = pricingConfig.tiers.license

  const getStatusLabel = (status: PackageStatus) => {
    if (status === 'available') return t('pricing.statusAvailable')
    if (status === 'preview') return t('pricing.statusPreview')
    return t('pricing.statusWaitlist')
  }

  return (
    <section
      id="harga"
      className="border-b-2 border-border-strong py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Pro Period Segmented Control */}
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.1rem)] font-extrabold tracking-tight text-foreground">
            {t('pricing.title')}
          </h2>

          <LazyMotion features={domAnimation}>
            <div
              role="tablist"
              aria-label={t('pricing.periodToggleLabel')}
              className="inline-grid grid-cols-3 border-2 border-border-strong bg-card p-1"
            >
              {proPeriodOrder.map((periodId) => {
                const summary = getProPeriodSummary(periodId)
                const isSelected = selectedPeriod === periodId
                return (
                  <button
                    key={periodId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setSelectedPeriod(periodId)
                      track('pricing_period_toggle', { period: periodId })
                    }}
                    className={`relative min-h-11 px-3 py-1.5 font-tabular text-xs font-extrabold transition-colors ${
                      isSelected ? 'text-background' : 'text-foreground hover:bg-secondary'
                    }`}
                  >
                    {isSelected && (
                      <m.span
                        layoutId="pro-period-indicator"
                        className="absolute inset-0 bg-foreground"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative z-10">{pick(summary.label)}</span>
                  </button>
                )
              })}
            </div>
          </LazyMotion>
        </div>

        {/* 3 Serrated Receipt Tickets: Free, Pro, Lisensi */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-3">
          {/* Ticket 1: Free */}
          <article className="receipt-ticket receipt-zigzag-bottom flex flex-col justify-between p-6 transition-transform duration-150 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  {pick(landingPricingCards.free.name)}
                </h3>
                <span className="ink-stamp text-[11px] text-success">
                  {getStatusLabel(freeTier.status)}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                {pick(landingPricingCards.free.tagline)}
              </p>

              <div className="receipt-perforation-strong my-4 pt-4">
                <div className="flex items-baseline gap-2">
                  <span className="font-tabular text-4xl font-extrabold text-foreground">
                    {formatIDR(freeTier.priceIDR)}
                  </span>
                  <span className="font-tabular text-xs font-bold text-muted-foreground">
                    {t('pricing.freeForeverSuffix')}
                  </span>
                </div>
              </div>

              <ul className="space-y-2 text-sm font-medium text-foreground">
                {landingPricingCards.free.bullets.map((b, i) => (
                  <li key={i} className="flex items-baseline gap-2">
                    <span aria-hidden="true" className="text-muted-foreground">•</span>
                    <span>{pick(b)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="receipt-perforation mt-6 pt-4">
              <Link
                href="/#download"
                onClick={() => track('plan_select', { tier: 'free' })}
                className="inline-flex min-h-11 w-full items-center justify-center border-2 border-border-strong bg-secondary px-4 py-2.5 text-sm font-extrabold text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                {pick(landingPricingCards.free.ctaLabel)}
              </Link>
            </div>
          </article>

          {/* Ticket 2: Pro */}
          <article className="receipt-ticket receipt-zigzag-bottom flex flex-col justify-between border-2 border-primary p-6 transition-transform duration-150 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  {pick(landingPricingCards.pro.name)}
                </h3>
                <span className="ink-stamp text-[11px] text-primary">
                  {getStatusLabel(proTier.status)}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                {pick(landingPricingCards.pro.tagline)}
              </p>

              <div className="receipt-perforation-strong my-4 pt-4">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="font-tabular text-4xl font-extrabold text-foreground">
                    {formatIDR(displayProPrice)}
                  </span>
                  <span className="font-tabular text-xs font-bold text-muted-foreground">
                    / {pick(activeProSummary.shortLabel)}
                  </span>
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-2 font-tabular text-xs font-bold">
                  <span>
                    {t('pricing.equivalentPerMonth')}{' '}
                    {activeProSummary.formattedMonthlyEquivalent}
                    {t('pricing.perMonthUnit')}
                  </span>
                  {activeProSummary.savingsPercent > 0 && (
                    <span className="stabilo-highlight">
                      {t('pricing.saveBadgePrefix')} {activeProSummary.savingsPercent}%
                    </span>
                  )}
                </div>
              </div>

              <ul className="space-y-2 text-sm font-medium text-foreground">
                {landingPricingCards.pro.bullets.map((b, i) => (
                  <li key={i} className="flex items-baseline gap-2">
                    <span aria-hidden="true" className="text-primary">•</span>
                    <span>{pick(b)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="receipt-perforation mt-6 pt-4">
              <Link
                href="/#waitlist"
                onClick={() =>
                  track('plan_select', { tier: 'pro', period: selectedPeriod })
                }
                className="btn-primary-stamp inline-flex min-h-11 w-full items-center justify-center px-4 py-2.5 text-sm font-extrabold"
              >
                {pick(landingPricingCards.pro.ctaLabel)}
              </Link>
            </div>
          </article>

          {/* Ticket 3: Lisensi Sekali Bayar */}
          <article className="receipt-ticket receipt-zigzag-bottom flex flex-col justify-between p-6 transition-transform duration-150 hover:-translate-y-0.5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-2xl font-extrabold text-foreground">
                  {pick(landingPricingCards.license.name)}
                </h3>
                <span className="ink-stamp text-[11px] text-foreground">
                  {getStatusLabel(licenseTier.status)}
                </span>
              </div>

              <p className="mt-1.5 text-sm font-medium text-muted-foreground">
                {pick(landingPricingCards.license.tagline)}
              </p>

              <div className="receipt-perforation-strong my-4 pt-4">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="stabilo-highlight font-tabular text-3xl font-extrabold">
                    {formatIDR(
                      licenseTier.earlyBird.enabled
                        ? licenseTier.earlyBird.priceIDR
                        : licenseTier.regularPriceIDR
                    )}
                  </span>
                  {licenseTier.earlyBird.enabled && (
                    <span className="font-tabular text-sm text-muted-foreground line-through">
                      {formatIDR(licenseTier.regularPriceIDR)}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 font-tabular text-xs font-bold text-muted-foreground">
                  {t('pricing.licenseOneTimeSuffix')}
                </p>
              </div>

              <ul className="space-y-2 text-sm font-medium text-foreground">
                {landingPricingCards.license.bullets.map((b, i) => (
                  <li key={i} className="flex items-baseline gap-2">
                    <span aria-hidden="true" className="text-muted-foreground">•</span>
                    <span>{pick(b)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="receipt-perforation mt-6 pt-4">
              <Link
                href="/#waitlist"
                onClick={() => track('plan_select', { tier: 'license' })}
                className="inline-flex min-h-11 w-full items-center justify-center border-2 border-border-strong bg-card px-4 py-2.5 text-sm font-extrabold text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                {pick(landingPricingCards.license.ctaLabel)}
              </Link>
            </div>
          </article>
        </div>

        {/* Footer Strip: 1 Trust Line + 1 Full Comparison Link + 1 AI Token Line */}
        <div className="mt-8 flex flex-col justify-between gap-3 border-t-2 border-dashed border-border-strong pt-5 text-xs font-bold sm:flex-row sm:items-center">
          <p className="font-tabular text-muted-foreground">{t('pricing.trustLine')}</p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/harga"
              className="text-foreground underline decoration-2 underline-offset-4 hover:text-primary"
            >
              {t('pricing.compareLink')} →
            </Link>
            <Link
              href="/harga#token-ai"
              className="text-primary underline decoration-2 underline-offset-4 hover:opacity-85"
            >
              {t('pricing.aiTokenLine')} →
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
