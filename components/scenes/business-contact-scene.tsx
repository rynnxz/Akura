'use client'

import Link from 'next/link'
import {
  AtSign,
  Building2,
  Clock,
  CreditCard,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'
import { useLanguage } from '@/lib/language-context'

export function BusinessContactScene() {
  const { t, pick } = useLanguage()

  return (
    <section
      id="kontak"
      aria-labelledby="business-contact-heading"
      className="border-b-2 border-border-strong bg-background py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2
            id="business-contact-heading"
            className="font-display text-[clamp(1.75rem,3.8vw,2.5rem)] font-extrabold tracking-tight text-foreground"
          >
            {t('contact.title')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Business Identity & Operational Address Card (7 cols) */}
          <div className="receipt-surface flex flex-col justify-between p-6 lg:col-span-7">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div className="border-b border-dashed border-border pb-3">
                <dt className="flex items-center gap-1.5 font-tabular text-xs font-bold uppercase text-muted-foreground">
                  <Building2 className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t('contact.brandLabel')}</span>
                </dt>
                <dd className="mt-1 font-display text-base font-extrabold text-foreground">
                  {brandConfig.businessInfo.brandLabel}
                </dd>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {t('contact.creatorLabel')}:{' '}
                  <strong className="font-bold text-foreground">{brandConfig.creator.name}</strong>
                </p>
              </div>

              <div className="border-b border-dashed border-border pb-3">
                <dt className="font-tabular text-xs font-bold uppercase text-muted-foreground">
                  {t('contact.productLabel')}
                </dt>
                <dd className="mt-1 font-semibold text-foreground">
                  {t('contact.productDesc')}
                </dd>
              </div>

              <div className="border-b border-dashed border-border pb-3 sm:col-span-2">
                <dt className="flex items-center gap-1.5 font-tabular text-xs font-bold uppercase text-muted-foreground">
                  <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t('contact.addressLabel')}</span>
                </dt>
                <dd className="mt-1 font-semibold text-foreground">
                  {brandConfig.businessInfo.operationalAddress}
                </dd>
                {brandConfig.businessInfo.isAddressPlaceholder && (
                  <p className="mt-1.5 inline-block border border-border-strong bg-secondary px-2 py-0.5 font-tabular text-[11px] font-bold text-foreground">
                    {t('contact.addressPlaceholderHint')}
                  </p>
                )}
              </div>

              <div className="border-b border-dashed border-border pb-3">
                <dt className="flex items-center gap-1.5 font-tabular text-xs font-bold uppercase text-muted-foreground">
                  <Mail className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t('contact.emailLabel')}</span>
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${brandConfig.contact.supportEmail}`}
                    className="font-tabular font-bold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    {brandConfig.contact.supportEmail}
                  </a>
                </dd>
              </div>

              <div className="border-b border-dashed border-border pb-3">
                <dt className="flex items-center gap-1.5 font-tabular text-xs font-bold uppercase text-muted-foreground">
                  <MessageCircle className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t('contact.whatsappLabel')}</span>
                </dt>
                <dd className="mt-1">
                  <a
                    href={buildWhatsAppUrl(
                      `Halo tim ${brandConfig.productName}, saya butuh bantuan mengenai aplikasi kasir.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-tabular font-bold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    {brandConfig.contact.whatsappDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-1.5 font-tabular text-xs font-bold uppercase text-muted-foreground">
                  <Globe className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t('contact.websiteLabel')}</span>
                </dt>
                <dd className="mt-1">
                  <a
                    href={`${brandConfig.siteUrl}/`}
                    className="font-tabular font-bold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    {brandConfig.siteUrl}/
                  </a>
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-1.5 font-tabular text-xs font-bold uppercase text-muted-foreground">
                  <AtSign className="size-3.5 text-primary" aria-hidden="true" />
                  <span>{t('contact.instagramLabel')}</span>
                </dt>
                <dd className="mt-1">
                  <a
                    href={brandConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-tabular font-bold text-foreground underline underline-offset-4 hover:text-primary"
                  >
                    {brandConfig.contact.instagramHandle}
                  </a>
                </dd>
              </div>
            </dl>

            <div className="receipt-perforation mt-5 flex flex-wrap items-center justify-between gap-2 pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-tabular font-bold text-muted-foreground">
                <Clock className="size-3.5 text-primary" aria-hidden="true" />
                <span>
                  {t('contact.hoursLabel')}: {pick(brandConfig.businessInfo.supportHours)}
                </span>
              </span>
              <div className="flex items-center gap-3 font-bold">
                <Link href="/privacy" className="text-foreground underline underline-offset-4 hover:text-primary">
                  Privasi
                </Link>
                <Link href="/terms" className="text-foreground underline underline-offset-4 hover:text-primary">
                  Ketentuan
                </Link>
              </div>
            </div>
          </div>

          {/* Support Guide + Duitku Sandbox Verification Entry (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="receipt-surface p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
                <h3 className="font-display text-lg font-extrabold text-foreground">
                  {t('contact.supportGuideTitle')}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                {t('contact.supportGuideBody')}
              </p>
            </div>

            <div className="receipt-ticket receipt-zigzag-bottom flex flex-1 flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="flex items-center gap-2 font-display text-base font-extrabold text-foreground">
                    <CreditCard className="size-4 text-primary" aria-hidden="true" />
                    <span>{t('contact.sandboxCardTitle')}</span>
                  </h3>
                  <span className="ink-stamp text-[10px] text-primary">
                    {t('contact.sandboxCardBadge')}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {t('contact.sandboxCardBody')}
                </p>
              </div>

              <div className="receipt-perforation mt-5 pt-4">
                <Link
                  href="/sandbox-payment"
                  className="btn-primary-stamp inline-flex min-h-11 w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide"
                >
                  <CreditCard className="size-4" aria-hidden="true" />
                  <span>{t('contact.sandboxCardCta')}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
