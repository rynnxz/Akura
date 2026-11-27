'use client'

import Link from 'next/link'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { LenisProvider } from '@/motion/lenis-provider'
import { Navbar } from './navbar'
import { PricingScene } from '@/components/scenes/pricing-scene'
import { AiAssistant } from './ai-assistant'
import { FaqFooterScene } from '@/components/scenes/faq-footer-scene'
import { WaitlistForm } from './waitlist-form'
import { pricingConfig } from '@/content/pricing'
import { faqItems } from '@/content/faq'
import { useLanguage } from '@/lib/language-context'

export function PricingPageView() {
  const { t, pick } = useLanguage()

  return (
    <LenisProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          <section className="border-b-2 border-border-strong py-10 lg:py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 text-xs font-extrabold text-primary underline underline-offset-4"
              >
                <ArrowLeft className="size-4" aria-hidden="true" />
                <span>{t('licensePage.backHome')}</span>
              </Link>

              <h1 className="mt-3 font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                {t('pricingPage.title')}
              </h1>
              <p className="mt-3 max-w-3xl text-base text-muted-foreground">
                {t('pricingPage.subtitle')}
              </p>

              <div className="receipt-surface mt-6 flex items-start gap-3 p-5">
                <ShieldCheck
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-extrabold text-foreground">
                    {t('pricingPage.downgradePolicyTitle')}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {t('pricingPage.downgradePolicyBody')}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3 Ticket Cards with Period Toggle */}
          <PricingScene />

          {/* Complete 15-Row Feature Comparison Table & Trust Guarantees (moved from Landing) */}
          <section
            id="perbandingan"
            className="border-b-2 border-border-strong py-12 lg:py-16"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <h2
                id="comparison-matrix-heading"
                className="font-display text-2xl font-extrabold text-foreground sm:text-3xl"
              >
                {t('pricing.matrixTitle')}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {t('pricing.matrixSubtitle')}
              </p>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="comparison-matrix-heading"
                className="comparison-table-region receipt-surface mt-6"
              >
                <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="border-b-2 border-border-strong bg-secondary">
                    <tr>
                      <th
                        scope="col"
                        className="sticky left-0 z-20 bg-secondary px-4 py-3.5 font-extrabold text-foreground"
                      >
                        {t('pricing.matrixColFeature')}
                      </th>
                      <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                        {t('pricing.matrixColFree')}
                      </th>
                      <th
                        scope="col"
                        className="bg-accent/50 px-4 py-3.5 font-extrabold text-accent-foreground"
                      >
                        {t('pricing.matrixColPro')}
                      </th>
                      <th scope="col" className="px-4 py-3.5 font-extrabold text-foreground">
                        {t('pricing.matrixColLicense')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {pricingConfig.comparisonMatrix.map((row) => (
                      <tr key={row.id} className="hover:bg-secondary/40">
                        <th
                          scope="row"
                          className="sticky left-0 z-10 bg-card px-4 py-3 font-bold text-foreground"
                        >
                          {pick(row.feature)}
                        </th>
                        <td className="px-4 py-3 font-tabular text-foreground">
                          {pick(row.free)}
                        </td>
                        <td className="bg-accent/15 px-4 py-3 font-tabular font-extrabold text-foreground">
                          {pick(row.pro)}
                        </td>
                        <td
                          className={`px-4 py-3 font-tabular ${
                            row.highlightLimitation === 'license'
                              ? 'font-extrabold text-primary'
                              : 'text-foreground'
                          }`}
                        >
                          {pick(row.license)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 4 Detailed Trust Guarantees */}
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {pricingConfig.trustGuarantees.map((item) => (
                  <div key={item.id} className="receipt-surface p-4">
                    <h3 className="text-xs font-extrabold text-foreground">
                      {pick(item.title)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {pick(item.description)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Full AI Token Breakdown (#token-ai) */}
          <AiAssistant />

          {/* Waitlist Form */}
          <section className="border-b-2 border-border-strong py-12 lg:py-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <WaitlistForm />
            </div>
          </section>

          {/* Full 8-Question FAQ (#faq) + Minimal Footer */}
          <FaqFooterScene items={faqItems} />
        </main>
      </div>
    </LenisProvider>
  )
}
