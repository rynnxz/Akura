'use client'

import Link from 'next/link'
import { Download, ShieldCheck, Store } from 'lucide-react'
import { WaitlistForm } from '@/components/akura/waitlist-form'
import { useLanguage } from '@/lib/language-context'
import { brandConfig } from '@/config/brand'
import { track } from '@/lib/analytics'

export function DownloadWaitlistScene() {
  const { t, pick } = useLanguage()

  return (
    <section
      id="download"
      className="border-b-2 border-border-strong py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct APK Download + 3 Short Icon Steps (5 cols) */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[clamp(1.85rem,4.2vw,3.1rem)] font-extrabold leading-tight tracking-tight text-foreground">
              {t('download.title')}
            </h2>
            <p className="mt-2 text-lg font-semibold text-muted-foreground">
              {t('download.subtitle')}
            </p>

            <div className="mt-6">
              <a
                href={brandConfig.download.apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  track('apk_download', {
                    version: brandConfig.download.version,
                    location: 'download_scene',
                  })
                }
                className="btn-primary-stamp inline-flex min-h-12 w-full items-center justify-center gap-2.5 px-6 py-3.5 text-base font-extrabold sm:w-auto"
              >
                <Download className="size-5" aria-hidden="true" />
                <span>{t('download.downloadApkBtn')}</span>
              </a>

              <div className="mt-3 flex flex-wrap items-center gap-2.5 font-tabular text-xs font-bold text-muted-foreground">
                <span>v{brandConfig.download.version}</span>
                <span>•</span>
                <span>{pick(brandConfig.download.releaseDateLabel)}</span>
                <span>•</span>
                <Link
                  href="/rilis"
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  {t('download.changelogLink')}
                </Link>
              </div>
            </div>

            {/* 3 Install Steps with Icons (Strictly 3 words per step) */}
            <ol className="mt-6 grid grid-cols-3 gap-2.5 border-t-2 border-dashed border-border-strong pt-5">
              <li className="border-2 border-border-strong bg-card p-3">
                <Download className="size-4 text-primary" aria-hidden="true" />
                <span className="mt-1.5 block font-tabular text-xs font-extrabold text-foreground">
                  1. {t('download.installStep1')}
                </span>
              </li>
              <li className="border-2 border-border-strong bg-card p-3">
                <ShieldCheck className="size-4 text-primary" aria-hidden="true" />
                <span className="mt-1.5 block font-tabular text-xs font-extrabold text-foreground">
                  2. {t('download.installStep2')}
                </span>
              </li>
              <li className="border-2 border-border-strong bg-card p-3">
                <Store className="size-4 text-primary" aria-hidden="true" />
                <span className="mt-1.5 block font-tabular text-xs font-extrabold text-foreground">
                  3. {t('download.installStep3')}
                </span>
              </li>
            </ol>
          </div>

          {/* Right Column: Compact 2-Field Waitlist Form (7 cols) */}
          <div id="waitlist" className="scroll-mt-20 lg:col-span-7">
            <WaitlistForm />
          </div>
        </div>
      </div>
    </section>
  )
}
