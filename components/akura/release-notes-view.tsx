'use client'

import Link from 'next/link'
import { AlertCircle, ArrowLeft, Download } from 'lucide-react'
import { LenisProvider } from '@/motion/lenis-provider'
import { Navbar } from './navbar'
import { Footer } from './footer'
import { useLanguage } from '@/lib/language-context'
import { changelogReleases } from '@/content/changelog'
import { brandConfig } from '@/config/brand'

export function ReleaseNotesView() {
  const { t, pick } = useLanguage()

  return (
    <LenisProvider>
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 text-xs font-extrabold text-primary underline underline-offset-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{t('licensePage.backHome')}</span>
          </Link>

          <div className="mt-4">
            <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {t('changelogPage.title')}
            </h1>
            <p className="mt-2 text-base text-muted-foreground">
              {t('changelogPage.subtitle')}
            </p>
          </div>

          <div className="mt-8 space-y-8">
            {changelogReleases.map((rel) => (
              <article
                key={rel.version}
                className="receipt-ticket receipt-zigzag-bottom p-6 sm:p-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-border-strong pb-4">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h2 className="font-tabular text-2xl font-extrabold text-foreground">
                        v{rel.version}
                      </h2>
                      <span className="stabilo-highlight font-tabular text-xs">
                        Build #{rel.buildNumber}
                      </span>
                    </div>
                    <p className="mt-1 font-tabular text-xs text-muted-foreground">
                      {pick(rel.releaseDateLabel)} • {pick(rel.stageLabel)}
                    </p>
                  </div>

                  <a
                    href={brandConfig.download.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-4 py-2 text-xs font-extrabold"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    <span>{t('download.downloadApkBtn')}</span>
                  </a>
                </div>

                <p className="mt-4 text-sm font-medium leading-relaxed text-foreground sm:text-base">
                  {pick(rel.summary)}
                </p>

                <div className="mt-6 space-y-6">
                  {rel.sections.map((sec) => (
                    <div key={sec.id}>
                      <h3 className="font-display text-base font-extrabold text-foreground">
                        {pick(sec.title)}
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {sec.items.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-baseline gap-2.5 text-sm leading-relaxed text-muted-foreground"
                          >
                            <span className="font-tabular text-xs font-bold text-primary">
                              0{idx + 1}
                            </span>
                            <span>{pick(item)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="receipt-perforation-strong mt-8 bg-secondary/60 p-4 pt-4">
                  <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-primary">
                    <AlertCircle className="size-4" aria-hidden="true" />
                    <span>{t('changelogPage.limitationsTitle')}</span>
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-muted-foreground">
                    {rel.knownLimitations.map((lim, idx) => (
                      <li key={idx}>• {pick(lim)}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </main>
        <Footer />
      </div>
    </LenisProvider>
  )
}
