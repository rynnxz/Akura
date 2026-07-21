'use client'

import { motion } from 'framer-motion'
import { Download, Monitor, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from './reveal'
import { useLanguage } from '@/lib/language-context'

const DOWNLOAD_URL = 'https://download.akura.my.id/latest/akura.apk'

const highlights = [
  { key: 'download.highlight1' },
  { key: 'download.highlight2' },
  { key: 'download.highlight3' },
  { key: 'download.highlight4' },
]

export function DownloadSection() {
  const { t } = useLanguage()

  return (
    <section id="download" className="relative scroll-mt-24 py-24">
      <div className="pointer-events-none absolute left-1/2 top-10 size-[36rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />
      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/15 text-primary"
            >
              <Download className="size-7" />
            </motion.div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {t('download.title')}
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              {t('download.description')}
            </p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-foreground">
              <Monitor className="size-4 text-primary" />
              {t('download.version')}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 flex justify-center">
            <motion.a
              href={DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass group flex w-full max-w-md flex-col items-center gap-5 rounded-2xl border border-border/60 p-8 text-center transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_36px_-8px_oklch(0.55_0.24_290/0.5)]"
            >
              <span className="flex size-14 items-center justify-center rounded-xl bg-primary/15 text-primary transition-transform duration-300 group-hover:scale-110">
                <Download className="size-7" />
              </span>
              <div>
                <h3 className="text-lg font-semibold">{t('download.official')}</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {t('download.officialDesc')}
                </p>
              </div>
              <Button
                className="w-full bg-primary shadow-[0_0_24px_oklch(0.55_0.24_290/0.4)] hover:bg-primary/90"
                nativeButton={false}
              >
                <Download className="size-4" /> {t('download.btn')}
              </Button>
            </motion.a>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 rounded-2xl border border-border/40 bg-secondary/20 p-6">
            <h4 className="text-center text-sm font-medium text-foreground">
              {t('download.includesTitle')}
            </h4>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {highlights.map((h) => (
                <span
                  key={h.key}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                  {t(h.key)}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {t('download.note')}
        </p>
      </div>
    </section>
  )
}
