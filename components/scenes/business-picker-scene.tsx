'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LazyMotion, domAnimation, m } from 'motion/react'
import { businessChoices, type BusinessChoiceItem } from '@/content/features'
import { useLanguage } from '@/lib/language-context'
import { track } from '@/lib/analytics'

const useCaseLinks: Record<BusinessChoiceItem['id'], { href: string; labelId: string; labelEn: string }> = {
  warkop: {
    href: '/untuk/warkop',
    labelId: 'Panduan kasir warkop',
    labelEn: 'Warkop POS guide',
  },
  coffee: {
    href: '/untuk/warkop',
    labelId: 'Lihat fitur kedai kopi',
    labelEn: 'See coffee shop features',
  },
  wholesale: {
    href: '/untuk/warung-kelontong',
    labelId: 'Panduan kasir warung kelontong',
    labelEn: 'Grocery store POS guide',
  },
  offline_pc: {
    href: '/lisensi',
    labelId: 'Pelajari lisensi sekali bayar',
    labelEn: 'Learn about one-time license',
  },
}

export function BusinessPickerScene() {
  const { t, pick, language } = useLanguage()
  const [selectedId, setSelectedId] = useState<BusinessChoiceItem['id']>('warkop')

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
                  id={`usaha-tab-${choice.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`usaha-panel-${choice.id}`}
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

          {/* All 4 tabpanels rendered in SSR DOM; non-selected panels use hidden for visual clarity */}
          <div className="mt-6">
            {businessChoices.map((choice) => {
              const isSelected = choice.id === selectedId
              const useCaseLink = useCaseLinks[choice.id]
              return (
                <div
                  key={choice.id}
                  id={`usaha-panel-${choice.id}`}
                  role="tabpanel"
                  aria-labelledby={`usaha-tab-${choice.id}`}
                  hidden={!isSelected}
                  className="receipt-surface flex flex-col justify-between gap-5 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="space-y-1.5">
                    <span className="stabilo-highlight font-tabular text-xs font-extrabold uppercase">
                      {pick(choice.planBadge)}
                    </span>
                    <p className="text-base font-semibold text-foreground sm:text-lg">
                      {pick(choice.oneLiner)}
                    </p>
                    <p className="pt-1 text-xs font-bold">
                      <Link
                        href={useCaseLink.href}
                        className="text-primary underline underline-offset-4 hover:opacity-80"
                      >
                        {language === 'en' ? useCaseLink.labelEn : useCaseLink.labelId}
                      </Link>
                    </p>
                  </div>

                  <Link
                    href={choice.ctaHref}
                    onClick={() =>
                      track('plan_select', {
                        source: `chip_${choice.id}`,
                        tier: choice.recommendedTierId,
                      })
                    }
                    className="btn-primary-stamp inline-flex min-h-11 shrink-0 items-center justify-center px-5 py-2.5 text-sm font-extrabold"
                  >
                    {pick(choice.ctaLabel)}
                  </Link>
                </div>
              )
            })}
          </div>
        </LazyMotion>
      </div>
    </section>
  )
}
