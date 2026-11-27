'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { landingFaqItems, type FaqItem } from '@/content/faq'
import { useLanguage } from '@/lib/language-context'
import { brandConfig } from '@/config/brand'
import { Footer } from '@/components/akura/footer'

interface FaqFooterSceneProps {
  items?: FaqItem[]
  customTitle?: string
  showFooter?: boolean
  showAllFaqLink?: boolean
}

export function FaqFooterScene({
  items = landingFaqItems,
  customTitle,
  showFooter = true,
  showAllFaqLink = false,
}: FaqFooterSceneProps) {
  const { t, pick } = useLanguage()
  // All FAQ items closed visually by default, while answers remain in SSR DOM for SEO/GEO & accessibility
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <>
      <section id="faq" className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-[clamp(1.85rem,4.2vw,2.75rem)] font-extrabold tracking-tight text-foreground">
              {customTitle || t('faq.title')}
            </h2>
            {showAllFaqLink && (
              <Link
                href="/faq"
                className="text-sm font-extrabold text-primary underline underline-offset-4 hover:opacity-80"
              >
                Lihat semua tanya jawab
              </Link>
            )}
          </div>

          <div className="mt-6 divide-y-2 divide-border-strong border-y-2 border-border-strong">
            {items.map((item) => {
              const isOpen = openId === item.id
              const panelId = `faq-answer-${item.id}`
              const buttonId = `faq-question-${item.id}`
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left text-base font-extrabold text-foreground transition-colors hover:text-primary"
                    >
                      <span>{pick(item.question)}</span>
                      <ChevronDown
                        className={`size-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-primary' : 'text-foreground'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`grid transition-[grid-template-rows,opacity] duration-200 ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
                        {pick(item.answer)}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Section 4.4: Human Touch Slot ("Orang di balik produk", disabled until owner populates) */}
          {brandConfig.founderStory.enabled && brandConfig.founderStory.photoSrc && (
            <div className="receipt-surface mt-10 flex items-center gap-4 p-5">
              <Image
                src={brandConfig.founderStory.photoSrc}
                alt={brandConfig.founderStory.nameRole}
                width={56}
                height={56}
                loading="lazy"
                className="size-14 border-2 border-border-strong object-cover"
              />
              <div className="text-sm">
                <p className="font-bold text-foreground">
                  {pick(brandConfig.founderStory.sentence1)}
                </p>
                <p className="mt-0.5 text-muted-foreground">
                  {pick(brandConfig.founderStory.sentence2)}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      {showFooter && <Footer />}
    </>
  )
}
