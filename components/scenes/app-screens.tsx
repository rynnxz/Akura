'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useLanguage } from '@/lib/language-context'

const screens = [
  { file: 'kasir', title: { id: 'Kasir', en: 'Checkout' }, alt: { id: 'Katalog kasir dengan kopi susu dan matcha serta ringkasan keranjang.', en: 'Cashier product catalog with coffee, matcha, and the cart summary.' } },
  { file: 'analitik', title: { id: 'Analitik', en: 'Analytics' }, alt: { id: 'Ringkasan analitik penjualan di toko contoh.', en: 'Sales analytics for a sample store.' } },
  { file: 'profil-usaha', title: { id: 'Konfigurasi usaha', en: 'Store setup' }, alt: { id: 'Pengaturan nama, kategori, dan mode kasir untuk toko baru.', en: 'Onboarding form for a new store with shop name, category, and checkout mode.' } },
]

export function AppScreens() {
  const { pick } = useLanguage()
  const [current, setCurrent] = useState(screens[0].file)
  return (
    <section aria-labelledby="app-screens-title" className="border-b border-border bg-secondary/50 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="app-screens-title" className="mb-7 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
          {pick({ id: 'Tampilan aplikasi Android', en: 'Inside the Android app' })}
        </h2>
        <div className="mb-5 flex flex-wrap gap-2 sm:hidden">
          {screens.map(screen => (
            <button
              key={screen.file}
              type="button"
              aria-pressed={current === screen.file}
              aria-controls={'screen-' + screen.file}
              onClick={() => setCurrent(screen.file)}
              className="min-h-11 rounded-full border border-border px-3 text-sm font-semibold aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {pick(screen.title)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-8 sm:grid-cols-3">
          {screens.map(screen => (
            <figure id={'screen-' + screen.file} key={screen.file} className={(current === screen.file ? 'block' : 'hidden') + ' w-full max-w-80 sm:block'}>
              <figcaption className="sr-only font-semibold sm:not-sr-only sm:mb-2">{pick(screen.title)}</figcaption>
              <Image src={'/screens/' + screen.file + '.png'} width={630} height={1275} sizes="(max-width: 639px) 85vw, (max-width: 1100px) 29vw, 320px" alt={pick(screen.alt)} className="h-auto w-full rounded-xl border border-border bg-card shadow-sm" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
