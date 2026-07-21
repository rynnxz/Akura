'use client'

import { motion } from 'framer-motion'
import { RefreshCw, BarChart3, Package, Palette, Bug } from 'lucide-react'
import { Reveal } from './reveal'
import { useLanguage } from '@/lib/language-context'

const categories = [
  {
    icon: RefreshCw,
    titleKey: 'changelog.refund',
    items: [
      'changelog.refund1',
      'changelog.refund2',
      'changelog.refund3',
      'changelog.refund4',
      'changelog.refund5',
    ],
  },
  {
    icon: BarChart3,
    titleKey: 'changelog.reports',
    items: [
      'changelog.reports1',
      'changelog.reports2',
      'changelog.reports3',
      'changelog.reports4',
      'changelog.reports5',
    ],
  },
  {
    icon: Package,
    titleKey: 'changelog.product',
    items: [
      'changelog.product1',
      'changelog.product2',
      'changelog.product3',
      'changelog.product4',
    ],
  },
  {
    icon: Palette,
    titleKey: 'changelog.ui',
    items: [
      'changelog.ui1',
      'changelog.ui2',
      'changelog.ui3',
      'changelog.ui4',
      'changelog.ui5',
    ],
  },
  {
    icon: Bug,
    titleKey: 'changelog.other',
    items: [
      'changelog.other1',
      'changelog.other2',
      'changelog.other3',
      'changelog.other4',
      'changelog.other5',
    ],
  },
]

export function Changelog() {
  const { t } = useLanguage()

  return (
    <section id="changelog" className="relative py-24">
      <div className="pointer-events-none absolute right-0 top-20 size-[30rem] rounded-full bg-accent/15 blur-[130px]" />
      <div className="relative mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {t('changelog.title')}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t('changelog.description')}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {categories.map((cat, i) => (
            <Reveal key={cat.titleKey} delay={i * 0.06}>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="glass h-full rounded-2xl border border-border/60 p-6 transition-all duration-300 hover:border-primary/30"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
                    <cat.icon className="size-4.5" />
                  </span>
                  <h3 className="text-sm font-semibold">{t(cat.titleKey)}</h3>
                </div>
                <ul className="mt-4 space-y-2">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                      {t(item)}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
