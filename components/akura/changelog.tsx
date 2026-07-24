'use client'

import { motion } from 'framer-motion'
import {
  Bug,
  CircleAlert,
  FlaskConical,
  Info,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'
import { Reveal } from './reveal'
import { useLanguage } from '@/lib/language-context'

const categories = [
  {
    icon: ShieldCheck,
    titleKey: 'changelog.security',
    items: [
      'changelog.security1',
      'changelog.security2',
      'changelog.security3',
      'changelog.security4',
      'changelog.security5',
    ],
  },
  {
    icon: Bug,
    titleKey: 'changelog.fixes',
    items: [
      'changelog.fixes1',
      'changelog.fixes2',
      'changelog.fixes3',
      'changelog.fixes4',
      'changelog.fixes5',
    ],
  },
  {
    icon: Smartphone,
    titleKey: 'changelog.android',
    items: [
      'changelog.android1',
      'changelog.android2',
      'changelog.android3',
      'changelog.android4',
    ],
  },
  {
    icon: FlaskConical,
    titleKey: 'changelog.testing',
    items: [
      'changelog.testing1',
      'changelog.testing2',
      'changelog.testing3',
      'changelog.testing4',
      'changelog.testing5',
    ],
  },
  {
    icon: CircleAlert,
    titleKey: 'changelog.notes',
    items: [
      'changelog.notes1',
      'changelog.notes2',
      'changelog.notes3',
      'changelog.notes4',
      'changelog.notes5',
    ],
  },
  {
    icon: Info,
    titleKey: 'changelog.versionInfo',
    items: [
      'changelog.versionName',
      'changelog.buildNumber',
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
            <p className="mt-3 text-sm font-medium text-primary">
              {t('changelog.releaseDate')}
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
