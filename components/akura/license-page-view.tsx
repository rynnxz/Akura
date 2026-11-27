'use client'

import Link from 'next/link'
import { ArrowLeft, Check, X } from 'lucide-react'
import { LenisProvider } from '@/motion/lenis-provider'
import { Navbar } from './navbar'
import { FaqFooterScene } from '@/components/scenes/faq-footer-scene'
import { WaitlistForm } from './waitlist-form'
import { useLanguage } from '@/lib/language-context'
import { pricingConfig, formatIDR } from '@/content/pricing'
import { licenseFaqItems } from '@/content/faq'

export function LicensePageView() {
  const { t, pick } = useLanguage()
  const license = pricingConfig.tiers.license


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

              <div className="mt-4 grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
                    {t('licensePage.title')}
                  </h1>
                  <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                    {t('licensePage.subtitle')}
                  </p>
                  <p className="mt-4 border-2 border-border-strong bg-accent px-4 py-3 text-sm font-extrabold text-accent-foreground">
                    {t('licensePage.internalStatus')}
                  </p>
                </div>

                <div className="receipt-ticket receipt-zigzag-bottom p-6 lg:col-span-5">
                  <span className="ink-stamp text-xs text-primary">
                    {t('pricing.statusWaitlist')}
                  </span>
                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="stabilo-highlight font-tabular text-3xl font-extrabold">
                      {formatIDR(license.earlyBird.priceIDR)}
                    </span>
                    <span className="font-tabular text-base text-muted-foreground line-through">
                      {formatIDR(license.regularPriceIDR)}
                    </span>
                  </div>
                  <p className="mt-2 font-tabular text-xs font-bold text-foreground">
                    {pick(license.earlyBird.badgeText)}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {t('pricing.licenseOneTimeSuffix')}. {t('pricing.licenseExtraDeviceNote')}{' '}
                    <strong className="font-tabular text-foreground">
                      {formatIDR(license.extraDevicePriceIDR)}
                    </strong>
                    .
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Gets vs Does Not Get Comparison */}
          <section className="border-b-2 border-border-strong py-12 lg:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-display text-2xl font-extrabold text-foreground sm:text-3xl">
                {t('licensePage.policyTitle')}
              </h2>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div className="receipt-surface p-6">
                  <h3 className="font-display text-lg font-extrabold text-success">
                    {t('pricing.licenseGetsTitle')}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-foreground">
                    {license.getsList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <Check
                          className="mt-1 size-4 shrink-0 text-success"
                          aria-hidden="true"
                        />
                        <span>{pick(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="receipt-surface p-6">
                  <h3 className="font-display text-lg font-extrabold text-primary">
                    {t('pricing.licenseDoesNotGetTitle')}
                  </h3>
                  <ul className="mt-4 space-y-3 text-sm text-foreground">
                    {license.doesNotGetList.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <X
                          className="mt-1 size-4 shrink-0 text-primary"
                          aria-hidden="true"
                        />
                        <span>{pick(item)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Waitlist Reservation Form */}
          <section className="border-b-2 border-border-strong py-12 lg:py-16">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
              <WaitlistForm defaultPlanInterest="license_early_bird" />
            </div>
          </section>

          {/* License FAQ + Minimal Footer */}
          <FaqFooterScene
            items={licenseFaqItems}
            customTitle={t('licensePage.faqTitle')}
          />
        </main>
      </div>
    </LenisProvider>
  )
}
