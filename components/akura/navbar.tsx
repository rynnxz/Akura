'use client'

import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { ThemeToggle } from './theme-toggle'
import { LanguageToggle } from './language-toggle'
import { useLanguage } from '@/lib/language-context'
import { brandConfig } from '@/config/brand'
import { track } from '@/lib/analytics'
import type { TranslationKey } from '@/content/site.id'

const navLinks: Array<{ labelKey: TranslationKey; href: string }> = [
  { labelKey: 'nav.features', href: '/fitur' },
  { labelKey: 'nav.pricing', href: '/harga' },
  { labelKey: 'nav.license', href: '/lisensi' },
  { labelKey: 'nav.blog', href: '/blog' },
  { labelKey: 'nav.faq', href: '/faq' },
]

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)
  const { t } = useLanguage()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY
      if (open || currentY < 56) {
        setHidden(false)
        lastScrollY.current = currentY
        return
      }
      const delta = currentY - lastScrollY.current
      if (delta > 8) {
        setHidden(true)
        lastScrollY.current = currentY
      } else if (delta < -8) {
        setHidden(false)
        lastScrollY.current = currentY
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 border-b-2 border-border-strong bg-background/95 backdrop-blur-xs transition-transform duration-200 ${
        hidden && !open ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8"
      >
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 px-1 py-1 text-foreground transition-opacity hover:opacity-85"
        >
          <Image
            src={brandConfig.logo.src}
            alt={brandConfig.logo.alt}
            width={34}
            height={34}
            priority
            className="size-8 shrink-0 object-contain"
          />
          <span className="font-display text-lg font-extrabold tracking-tight">
            {brandConfig.brandName}
          </span>
        </Link>

        {/* Desktop 3 Links */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center px-3 py-2 text-sm font-bold text-foreground transition-colors hover:bg-secondary"
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </div>

        {/* Desktop Controls */}
        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle />
          <ThemeToggle />
          <Link
            href="/download"
            onClick={() => track('cta_click', { location: 'navbar_download' })}
            className="btn-primary-stamp inline-flex min-h-11 items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold uppercase tracking-wide"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>{t('nav.downloadCta')}</span>
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="mobile-nav-panel"
            aria-label={open ? t('nav.closeMenu') : t('nav.menuButton')}
            className="inline-flex min-h-11 items-center gap-1.5 border-2 border-border-strong bg-card px-3 py-2 text-xs font-bold text-foreground transition-colors hover:bg-secondary"
          >
            {open ? (
              <>
                <X className="size-4" aria-hidden="true" />
                <span>{t('nav.closeMenu')}</span>
              </>
            ) : (
              <>
                <Menu className="size-4" aria-hidden="true" />
                <span>{t('nav.menuButton')}</span>
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Panel */}
      {open && (
        <div
          id="mobile-nav-panel"
          className="border-t-2 border-border-strong bg-card px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center px-3 py-2 text-base font-bold text-foreground transition-colors hover:bg-secondary"
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </div>

          <div className="receipt-perforation mt-3 flex flex-wrap items-center justify-between gap-3 pt-3">
            <ThemeToggle />
            <Link
              href="/download"
              onClick={() => {
                setOpen(false)
                track('cta_click', { location: 'mobile_nav_download' })
              }}
              className="btn-primary-stamp inline-flex min-h-11 flex-1 items-center justify-center gap-2 px-4 py-2 text-xs font-extrabold uppercase"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{t('nav.downloadCta')}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
