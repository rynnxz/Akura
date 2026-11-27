'use client'

import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Loader2, MessageCircle } from 'lucide-react'
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react'
import { useLanguage } from '@/lib/language-context'
import { validateWaitlistSubmission } from '@/lib/waitlist-schema'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'
import { track } from '@/lib/analytics'
import type { TranslationKey } from '@/content/site.id'

interface WaitlistFormProps {
  defaultPlanInterest?: string
}

const planChips: Array<{ id: string; labelKey: TranslationKey }> = [
  { id: 'pro_trial', labelKey: 'waitlist.chipProTrial' },
  { id: 'pro_yearly', labelKey: 'waitlist.chipProYearly' },
  { id: 'license_early_bird', labelKey: 'waitlist.chipLicense' },
]

export function WaitlistForm({ defaultPlanInterest = 'pro_yearly' }: WaitlistFormProps) {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const [whatsapp, setWhatsapp] = useState('')
  const [planInterest, setPlanInterest] = useState(defaultPlanInterest)
  const [showMore, setShowMore] = useState(false)
  const [businessType, setBusinessType] = useState('warkop')
  const [notes, setNotes] = useState('')
  const [honeypot, setHoneypot] = useState('')

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorKey, setErrorKey] = useState<TranslationKey | null>(null)
  const [followupWaUrl, setFollowupWaUrl] = useState<string>('')

  const buildDirectWaUrl = () => {
    const msg = [
      `Halo tim ${brandConfig.productName}:`,
      name.trim() ? `- Nama: ${name.trim()}` : '',
      whatsapp.trim() ? `- WhatsApp: ${whatsapp.trim()}` : '',
      `- Paket: ${planInterest}`,
      notes.trim() ? `- Perangkat: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n')
    return buildWhatsAppUrl(msg)
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorKey(null)

    const validation = validateWaitlistSubmission({
      name,
      whatsapp,
      businessType,
      planInterest,
      notes,
      companyWebsiteHoneypot: honeypot,
    })

    if (!validation.ok) {
      setStatus('error')
      setErrorKey(validation.errorCode as TranslationKey)
      return
    }

    setStatus('submitting')

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          whatsapp,
          businessType,
          planInterest,
          notes,
          companyWebsiteHoneypot: honeypot,
        }),
      })

      const data = (await response.json()) as {
        ok?: boolean
        errorCode?: string
        whatsappFollowupUrl?: string
      }

      if (!response.ok || !data.ok) {
        setStatus('error')
        setErrorKey((data.errorCode as TranslationKey) || 'waitlist.errGeneric')
        return
      }

      track('waitlist_submit', {
        businessType,
        planInterest,
      })

      setFollowupWaUrl(data.whatsappFollowupUrl || buildDirectWaUrl())
      setStatus('success')
    } catch {
      setStatus('error')
      setErrorKey('waitlist.errGeneric')
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="receipt-surface p-6 text-center"
      >
        <div className="mx-auto flex size-10 items-center justify-center border-2 border-border-strong bg-accent text-accent-foreground">
          <CheckCircle2 className="size-5" aria-hidden="true" />
        </div>
        <h3 className="mt-3 font-display text-xl font-extrabold text-foreground">
          {t('waitlist.successTitle')}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {t('waitlist.successDesc')}
        </p>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={followupWaUrl || buildDirectWaUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track('whatsapp_click', { source: 'waitlist_success' })}
            className="btn-primary-stamp inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2.5 text-sm font-extrabold"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            <span>{t('waitlist.sendWaConfirmationBtn')}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setName('')
              setWhatsapp('')
              setNotes('')
              setStatus('idle')
              setErrorKey(null)
            }}
            className="inline-flex min-h-11 items-center justify-center border-2 border-border-strong bg-card px-4 py-2 text-xs font-bold text-foreground hover:bg-secondary"
          >
            {t('waitlist.resetBtn')}
          </button>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="receipt-surface p-5 sm:p-6"
    >
      <h3 className="font-display text-lg font-extrabold text-foreground">
        {t('waitlist.title')}
      </h3>

      {/* Anti-spam Honeypot */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="waitlist-company-website">Company Website</label>
        <input
          id="waitlist-company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === 'error' && errorKey && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 border-2 border-destructive bg-destructive/10 p-2.5 text-xs font-bold text-destructive"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{t(errorKey)}</span>
        </div>
      )}

      {/* 2 Required Fields: Name & WhatsApp */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="waitlist-name"
            className="block text-xs font-extrabold text-foreground"
          >
            {t('waitlist.nameLabel')} *
          </label>
          <input
            id="waitlist-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={t('waitlist.namePlaceholder')}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block min-h-11 w-full border-2 border-border-strong bg-background px-3 py-2 text-sm font-medium text-foreground placeholder:text-muted-foreground/70"
          />
        </div>

        <div>
          <label
            htmlFor="waitlist-whatsapp"
            className="block text-xs font-extrabold text-foreground"
          >
            {t('waitlist.whatsappLabel')} *
          </label>
          <input
            id="waitlist-whatsapp"
            name="whatsapp"
            type="tel"
            required
            autoComplete="tel"
            placeholder={t('waitlist.whatsappPlaceholder')}
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            className="mt-1 block min-h-11 w-full border-2 border-border-strong bg-background px-3 py-2 font-tabular text-sm font-medium text-foreground placeholder:text-muted-foreground/70"
          />
        </div>
      </div>

      {/* Package Choice as Chips */}
      <div className="mt-3.5">
        <span className="block text-xs font-extrabold text-foreground">
          {t('waitlist.planInterestLabel')}
        </span>
        <div className="mt-1.5 flex flex-wrap gap-2">
          {planChips.map((chip) => {
            const active = planInterest === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setPlanInterest(chip.id)}
                className={`min-h-11 border-2 border-border-strong px-3 py-1.5 text-xs font-extrabold transition-colors ${
                  active
                    ? 'bg-foreground text-background'
                    : 'bg-background text-foreground hover:bg-secondary'
                }`}
              >
                {t(chip.labelKey)}
              </button>
            )
          })}
        </div>
      </div>

      {/* Collapsible Optional Fields (`+ tambah detail`) */}
      <div className="mt-3">
        <button
          type="button"
          onClick={() => setShowMore((prev) => !prev)}
          aria-expanded={showMore}
          className="min-h-11 font-tabular text-xs font-extrabold text-primary underline underline-offset-4 hover:opacity-80"
        >
          {showMore ? t('waitlist.hideDetailsBtn') : t('waitlist.moreDetailsBtn')}
        </button>

        <LazyMotion features={domAnimation}>
          <AnimatePresence initial={false}>
            {showMore && (
              <m.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2 grid gap-3 pt-1 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="waitlist-business-type"
                      className="block text-xs font-bold text-foreground"
                    >
                      {t('waitlist.businessTypeLabel')}
                    </label>
                    <select
                      id="waitlist-business-type"
                      name="businessType"
                      value={businessType}
                      onChange={(e) => setBusinessType(e.target.value)}
                      className="mt-1 block min-h-11 w-full border-2 border-border-strong bg-background px-2.5 py-2 text-xs font-medium text-foreground"
                    >
                      <option value="warkop">{t('waitlist.businessTypeWarkop')}</option>
                      <option value="coffee">{t('waitlist.businessTypeCoffee')}</option>
                      <option value="eatery">{t('waitlist.businessTypeEatery')}</option>
                      <option value="wholesale">{t('waitlist.businessTypeWholesale')}</option>
                      <option value="other">{t('waitlist.businessTypeOther')}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="waitlist-notes"
                      className="block text-xs font-bold text-foreground"
                    >
                      {t('waitlist.notesLabel')}
                    </label>
                    <input
                      id="waitlist-notes"
                      name="notes"
                      type="text"
                      placeholder={t('waitlist.notesPlaceholder')}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1 block min-h-11 w-full border-2 border-border-strong bg-background px-2.5 py-2 text-xs text-foreground"
                    />
                  </div>
                </div>
              </m.div>
            )}
          </AnimatePresence>
        </LazyMotion>
      </div>

      {/* Submit + Direct WhatsApp Alternative */}
      <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-primary-stamp inline-flex min-h-11 flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm font-extrabold disabled:opacity-60"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>{t('waitlist.submittingBtn')}</span>
            </>
          ) : (
            <span>{t('waitlist.submitBtn')}</span>
          )}
        </button>

        <a
          href={buildDirectWaUrl()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track('whatsapp_click', { source: 'waitlist_direct' })}
          className="inline-flex min-h-11 items-center justify-center gap-1.5 border-2 border-border-strong bg-card px-4 py-2.5 text-xs font-extrabold text-foreground transition-colors hover:bg-secondary"
        >
          <MessageCircle className="size-4 text-primary" aria-hidden="true" />
          <span>{t('waitlist.directWaBtn')}</span>
        </a>
      </div>
    </form>
  )
}
