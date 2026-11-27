'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { useLanguage } from '@/lib/language-context'

export function NotFoundView() {
  const { t } = useLanguage()

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="mx-auto flex max-w-lg flex-1 items-center px-4 py-16">
        <div className="receipt-surface w-full rounded-xl p-8 text-center">
          <p className="font-tabular text-xs font-bold uppercase tracking-wider text-primary">
            {t('notFound.code')}
          </p>
          <h1 className="mt-3 text-2xl font-extrabold text-foreground">
            {t('notFound.title')}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t('notFound.desc')}
          </p>
          <div className="receipt-perforation mt-6 flex flex-wrap justify-center gap-3 pt-5">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span>{t('notFound.backBtn')}</span>
            </Link>
            <Link
              href="/fitur"
              className="inline-flex min-h-11 items-center justify-center border-2 border-border-strong bg-card px-4 py-2.5 text-sm font-bold text-foreground hover:bg-secondary"
            >
              Lihat Fitur
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
