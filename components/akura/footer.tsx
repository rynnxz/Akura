'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'

export function Footer() {
  const { t, language } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t-2 border-border-strong bg-secondary/60 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand Identity & Business Info */}
          <div className="md:col-span-4">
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
                {brandConfig.businessInfo.brandLabel} ({brandConfig.productName})
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">
              {language === 'en' ? brandConfig.taglineShort.en : brandConfig.taglineShort.id}.{' '}
              {t('footer.brandSummary')}
            </p>

            {/* Operational Address & Website (Visible in Footer on Every Page) */}
            <address className="mt-4 space-y-1.5 not-italic text-xs">
              <div>
                <span className="block font-tabular text-[11px] font-bold uppercase text-muted-foreground">
                  {t('footer.addressLabel')}
                </span>
                <span className="font-semibold text-foreground">
                  {brandConfig.businessInfo.operationalAddress}
                </span>
              </div>
              <div>
                <span className="font-tabular text-[11px] font-bold uppercase text-muted-foreground">
                  {t('footer.websiteLabel')}:{' '}
                </span>
                <a
                  href={`${brandConfig.siteUrl}/`}
                  className="font-tabular font-bold text-foreground underline underline-offset-4 hover:text-primary"
                >
                  {brandConfig.siteUrl}/
                </a>
              </div>
            </address>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-tabular text-xs font-bold text-foreground">
              <a
                href={buildWhatsAppUrl(
                  `Halo tim ${brandConfig.productName}, saya ingin bertanya soal aplikasi kasir.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-primary"
              >
                WA {brandConfig.contact.whatsappDisplay}
              </a>
              <a
                href={`mailto:${brandConfig.contact.supportEmail}`}
                className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-primary"
              >
                {brandConfig.contact.supportEmail}
              </a>
              <a
                href={brandConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-primary"
              >
                Instagram {brandConfig.contact.instagramHandle}
              </a>
              {brandConfig.contact.linkedinUrl && (
                <a
                  href={brandConfig.contact.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-primary"
                >
                  LinkedIn
                </a>
              )}
              {brandConfig.contact.githubUrl && (
                <a
                  href={brandConfig.contact.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center underline underline-offset-4 hover:text-primary"
                >
                  GitHub
                </a>
              )}
            </div>
          </div>

          {/* Product Links */}
          <nav aria-label="Navigasi Produk" className="md:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-foreground">
              {t('footer.colProduct')}
            </h3>
            <ul className="mt-3 space-y-1 text-xs font-bold text-muted-foreground">
              <li>
                <Link href="/fitur" className="inline-flex min-h-9 items-center hover:text-primary">
                  Fitur Aplikasi Kasir
                </Link>
              </li>
              <li>
                <Link href="/harga" className="inline-flex min-h-9 items-center hover:text-primary">
                  Harga Paket &amp; Token AI
                </Link>
              </li>
              <li>
                <Link href="/lisensi" className="inline-flex min-h-9 items-center hover:text-primary">
                  Lisensi Sekali Bayar
                </Link>
              </li>
              <li>
                <Link href="/bandingkan" className="inline-flex min-h-9 items-center hover:text-primary">
                  Bandingkan Kasir Offline vs Online
                </Link>
              </li>
              <li>
                <Link href="/download" className="inline-flex min-h-9 items-center hover:text-primary">
                  Download APK Android
                </Link>
              </li>
              <li>
                <Link href="/rilis" className="inline-flex min-h-9 items-center hover:text-primary">
                  Catatan Rilis v{brandConfig.download.version}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Use-Case Links */}
          <nav aria-label="Untuk Jenis Usaha" className="md:col-span-3">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-foreground">
              {t('footer.colUseCases')}
            </h3>
            <ul className="mt-3 space-y-1 text-xs font-bold text-muted-foreground">
              <li>
                <Link
                  href="/untuk/warung-kelontong"
                  className="inline-flex min-h-9 items-center hover:text-primary"
                >
                  Kasir Warung Kelontong
                </Link>
              </li>
              <li>
                <Link
                  href="/untuk/warkop"
                  className="inline-flex min-h-9 items-center hover:text-primary"
                >
                  Kasir Warkop &amp; Kedai Kopi
                </Link>
              </li>
              <li>
                <Link
                  href="/untuk/pedagang-kaki-lima"
                  className="inline-flex min-h-9 items-center hover:text-primary"
                >
                  Kasir Pedagang Kaki Lima &amp; Starling
                </Link>
              </li>
              <li>
                <Link
                  href="/untuk/mahasiswa-wirausaha"
                  className="inline-flex min-h-9 items-center hover:text-primary"
                >
                  Kasir Mahasiswa Wirausaha
                </Link>
              </li>
            </ul>
          </nav>

          {/* Resources & Legal */}
          <nav aria-label="Panduan dan Legal" className="md:col-span-2">
            <h3 className="font-display text-xs font-extrabold uppercase tracking-wider text-foreground">
              {t('footer.colLegal')}
            </h3>
            <ul className="mt-3 space-y-1 text-xs font-bold text-muted-foreground">
              <li>
                <Link href="/blog" className="inline-flex min-h-9 items-center hover:text-primary">
                  Blog Panduan UMKM
                </Link>
              </li>
              <li>
                <Link href="/faq" className="inline-flex min-h-9 items-center hover:text-primary">
                  Tanya Jawab (FAQ)
                </Link>
              </li>
              <li>
                <Link
                  href="/sandbox-payment"
                  className="inline-flex min-h-9 items-center text-foreground hover:text-primary"
                >
                  {t('footer.sandboxLink')}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="inline-flex min-h-9 items-center hover:text-primary">
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link href="/terms" className="inline-flex min-h-9 items-center hover:text-primary">
                  Ketentuan Layanan
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="mt-8 border-t border-dashed border-border-strong pt-4 font-tabular text-[11px] text-muted-foreground">
          © {year} {brandConfig.businessInfo.brandLabel} ({brandConfig.productName}).{' '}
          {t('footer.copyrightSuffix')}
        </p>
      </div>
    </footer>
  )
}
