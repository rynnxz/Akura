'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { LazyMotion, domAnimation, m, AnimatePresence } from 'motion/react'
import { landingFaqItems, type FaqItem } from '@/content/faq'
import { useLanguage } from '@/lib/language-context'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'

interface FaqFooterSceneProps {
  items?: FaqItem[]
  customTitle?: string
  showFooter?: boolean
}

export function FaqFooterScene({
  items = landingFaqItems,
  customTitle,
  showFooter = true,
}: FaqFooterSceneProps) {
  const { t, pick } = useLanguage()
  // Section 2 & 5 Scene 6: All 5 FAQ items closed by default
  const [openId, setOpenId] = useState<string | null>(null)
  const year = new Date().getFullYear()

  return (
    <>
      <section id="faq" className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-[clamp(1.85rem,4.2vw,2.75rem)] font-extrabold tracking-tight text-foreground">
            {customTitle || t('faq.title')}
          </h2>

          <LazyMotion features={domAnimation}>
            <div className="mt-6 divide-y-2 divide-border-strong border-y-2 border-border-strong">
              {items.map((item) => {
                const isOpen = openId === item.id
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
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

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.18 }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 text-sm font-medium leading-relaxed text-muted-foreground sm:text-base">
                            {pick(item.answer)}
                          </p>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </LazyMotion>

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

      {showFooter && (
        <footer className="border-t-2 border-border-strong bg-secondary/60 py-8">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              {/* Brand Mark */}
              <Link href="/" className="inline-flex items-center gap-2.5">
                <Image
                  src={brandConfig.logo.src}
                  alt={brandConfig.logo.alt}
                  width={28}
                  height={28}
                  loading="lazy"
                  className="size-7 object-contain"
                />
                <span className="font-display text-base font-extrabold text-foreground">
                  {brandConfig.productName}
                </span>
              </Link>

              {/* Minimal Page Links */}
              <nav
                aria-label="Footer Navigation"
                className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold text-foreground"
              >
                <Link href="/harga" className="min-h-11 inline-flex items-center hover:text-primary">
                  /harga
                </Link>
                <Link href="/lisensi" className="min-h-11 inline-flex items-center hover:text-primary">
                  /lisensi
                </Link>
                <Link href="/rilis" className="min-h-11 inline-flex items-center hover:text-primary">
                  /rilis
                </Link>
                <Link href="/privacy" className="min-h-11 inline-flex items-center hover:text-primary">
                  /privacy
                </Link>
                <Link href="/terms" className="min-h-11 inline-flex items-center hover:text-primary">
                  /terms
                </Link>
              </nav>

              {/* Contact Channels */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-tabular text-xs font-bold text-foreground">
                <a
                  href={buildWhatsAppUrl(
                    `Halo tim ${brandConfig.productName}, saya ingin bertanya soal aplikasi kasir.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 inline-flex items-center underline underline-offset-4 hover:text-primary"
                >
                  WA {brandConfig.contact.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${brandConfig.contact.supportEmail}`}
                  className="min-h-11 inline-flex items-center underline underline-offset-4 hover:text-primary"
                >
                  {brandConfig.contact.supportEmail}
                </a>
                <a
                  href={brandConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 inline-flex items-center underline underline-offset-4 hover:text-primary"
                >
                  {brandConfig.contact.instagramHandle}
                </a>
              </div>
            </div>

            <p className="mt-4 border-t border-dashed border-border-strong pt-4 font-tabular text-[11px] text-muted-foreground">
              © {year} {brandConfig.productName}. {t('footer.copyrightSuffix')}
            </p>
          </div>
        </footer>
      )}
    </>
  )
}
