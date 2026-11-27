'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react'
import { businessChoices, type BusinessChoiceItem } from '@/content/features'
import { useLanguage } from '@/lib/language-context'
import { track } from '@/lib/analytics'

export function BusinessPickerScene() {
  const { t, pick } = useLanguage()
  const [selectedId, setSelectedId] = useState<BusinessChoiceItem['id']>('warkop')

  const activeChoice =
    businessChoices.find((c) => c.id === selectedId) ?? businessChoices[0]

  return (
    <section
      id="usaha"
      className="border-b-2 border-border-strong py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.1rem)] font-extrabold tracking-tight text-foreground">
          {t('usaha.title')}
        </h2>

        <LazyMotion features={domAnimation}>
          {/* 4 Business Chips */}
          <div
            role="tablist"
            aria-label={t('usaha.title')}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {businessChoices.map((choice) => {
              const isSelected = choice.id === selectedId
              return (
                <button
                  key={choice.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedId(choice.id)
                    track('business_chip_select', {
                      chip: choice.id,
                      tier: choice.recommendedTierId,
                    })
                  }}
                  className={`relative min-h-11 border-2 border-border-strong px-4 py-2.5 text-sm font-extrabold transition-colors ${
                    isSelected
                      ? 'text-primary-foreground'
                      : 'bg-card text-foreground hover:bg-secondary'
                  }`}
                >
                  {isSelected && (
                    <m.span
                      layoutId="business-chip-active"
                      className="absolute inset-0 bg-primary"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{pick(choice.chipLabel)}</span>
                </button>
              )
            })}
          </div>

          {/* Dynamic Recommendation Answer (1 Plan Name + 1 Sentence + 1 Button) */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <m.div
                key={activeChoice.id}
                layout
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="receipt-surface flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
              >
                <div className="space-y-1.5">
                  <span className="stabilo-highlight font-tabular text-xs font-extrabold uppercase">
                    {pick(activeChoice.planBadge)}
                  </span>
                  <p className="text-base font-semibold text-foreground sm:text-lg">
                    {pick(activeChoice.oneLiner)}
                  </p>
                </div>

                <Link
                  href={activeChoice.ctaHref}
                  onClick={() =>
                    track('plan_select', {
                      source: `chip_${activeChoice.id}`,
                      tier: activeChoice.recommendedTierId,
                    })
                  }
                  className="btn-primary-stamp inline-flex min-h-11 shrink-0 items-center justify-center px-5 py-2.5 text-sm font-extrabold"
                >
                  {pick(activeChoice.ctaLabel)}
                </Link>
              </m.div>
            </AnimatePresence>
          </div>
        </LazyMotion>
      </div>
    </section>
  )
}
