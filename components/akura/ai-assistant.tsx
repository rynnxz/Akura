'use client'

import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { pricingConfig, formatIDR } from '@/content/pricing'
import { track } from '@/lib/analytics'

export function AiAssistant() {
  const { t, pick } = useLanguage()
  const ai = pricingConfig.aiToken

  return (
    <section id="token-ai" className="border-b-2 border-border-strong py-12 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {t('pricingPage.tokenAiTitle')}
            </h2>
            <p className="mt-2 text-base text-muted-foreground">
              {t('pricingPage.tokenAiSubtitle')}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="border-2 border-border-strong bg-secondary px-3 py-1 font-tabular text-xs font-bold text-foreground">
                {t('pricingPage.freeBadge')}
              </span>
              <span className="stabilo-highlight border-2 border-border-strong px-3 py-1 font-tabular text-xs font-extrabold">
                {t('pricingPage.proBadge')}
              </span>
              <span className="border-2 border-border-strong bg-secondary px-3 py-1 font-tabular text-xs font-bold text-foreground">
                {t('pricingPage.licenseBadge')}
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {ai.capabilities.map((cap, idx) => (
                <div key={idx} className="receipt-surface p-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-extrabold text-foreground">
                      {pick(cap.title)}
                    </h3>
                    <span className="stabilo-highlight shrink-0 font-tabular text-xs">
                      {cap.costTokens} {t('pricingPage.tokensUnit')}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {pick(cap.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="receipt-ticket receipt-zigzag-bottom p-6">
              <div className="flex items-center justify-between gap-2 border-b-2 border-border-strong pb-3">
                <h3 className="font-display text-lg font-extrabold text-foreground">
                  {pick(ai.name)}
                </h3>
                <span className="ink-stamp text-[11px] text-primary">
                  {t('pricing.statusPreview')}
                </span>
              </div>

              <ul className="mt-4 space-y-3">
                {ai.packages.map((pkg) => (
                  <li
                    key={pkg.id}
                    className={`border-2 border-border-strong p-3.5 ${
                      pkg.popular ? 'bg-secondary' : 'bg-card'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-tabular text-base font-extrabold text-foreground">
                        {pkg.tokens} {t('pricingPage.tokensUnit')}
                      </span>
                      <span className="stabilo-highlight font-tabular text-lg font-extrabold">
                        {formatIDR(pkg.priceIDR)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {pick(pkg.usageNote)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="receipt-perforation mt-5 pt-4">
                <Link
                  href="#waitlist"
                  onClick={() => track('plan_select', { tier: 'ai_token' })}
                  className="btn-primary-stamp inline-flex min-h-11 w-full items-center justify-center px-4 py-2.5 text-sm font-extrabold"
                >
                  {t('pricing.ctaPreview')}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
