'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-border-strong bg-secondary/60 py-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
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

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-extrabold text-foreground"
          >
            <Link href="/harga" className="inline-flex min-h-11 items-center hover:text-primary">
              /harga
            </Link>
            <Link href="/lisensi" className="inline-flex min-h-11 items-center hover:text-primary">
              /lisensi
            </Link>
            <Link href="/rilis" className="inline-flex min-h-11 items-center hover:text-primary">
              /rilis
            </Link>
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-primary">
              /privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-primary">
              /terms
            </Link>
          </nav>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-tabular text-xs font-bold text-foreground">
            <a
              href={buildWhatsAppUrl(
                `Halo tim ${brandConfig.productName}, saya ingin bertanya soal aplikasi kasir.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
            >
              WA {brandConfig.contact.whatsappDisplay}
            </a>
            <a
              href={`mailto:${brandConfig.contact.supportEmail}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
            >
              {brandConfig.contact.supportEmail}
            </a>
            <a
              href={brandConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary"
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
  )
}
