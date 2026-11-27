import type { Metadata } from 'next'
import Link from 'next/link'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { blogPosts } from '@/content/blog'
import { BRAND_NAME } from '@/lib/site-config'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: 'Blog Panduan Kasir & Keuangan UMKM',
  description: `Artikel praktis untuk pemilik warung, warkop, dan UMKM Indonesia: cara memilih aplikasi kasir, hitung HPP, scan barcode HP, kelola shift, dan kasbon.`,
  path: '/blog',
  keywords: [
    'panduan kasir UMKM',
    'tips pembukuan warung kelontong',
    'cara hitung HPP UMKM',
    'aplikasi kasir offline warung',
  ],
})

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Blog UMKM', path: '/blog' },
          ]}
        />

        <header className="border-b-2 border-border-strong pb-8">
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            Panduan Kasir &amp; Pembukuan UMKM
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Kumpulan catatan singkat untuk pemilik warung kelontong, warkop, pedagang kaki lima, dan
            usaha rintisan: mulai dari memilih aplikasi kasir tanpa internet, menghitung HPP,
            mengatur shift kasir, sampai memakai barcode scanner di HP Android.
          </p>
        </header>

        <section aria-label="Daftar Artikel" className="mt-8 grid gap-5 md:grid-cols-2">
          {blogPosts.map((post) => (
            <article key={post.slug} className="receipt-surface flex flex-col justify-between p-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 font-tabular text-xs font-bold text-muted-foreground">
                  <span className="border border-border-strong bg-secondary px-2 py-0.5 text-foreground">
                    {post.category}
                  </span>
                  <span>•</span>
                  <time dateTime={post.updatedAt}>Diperbarui {post.updatedLabel}</time>
                  <span>•</span>
                  <span>{post.readingMinutes} menit baca</span>
                </div>
                <h2 className="mt-3 font-display text-xl font-extrabold leading-snug text-foreground">
                  <Link href={`/blog/${post.slug}`} className="hover:text-primary hover:underline">
                    {post.h1}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {post.seoDescription}
                </p>
              </div>
              <div className="receipt-perforation mt-5 pt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm font-extrabold text-primary underline underline-offset-4 hover:opacity-80"
                >
                  Baca panduan lengkap
                </Link>
              </div>
            </article>
          ))}
        </section>

        <section className="receipt-surface mt-12 p-6 sm:p-8">
          <h2 className="font-display text-xl font-extrabold text-foreground">
            Mau langsung praktik mencatat transaksi di HP kasir?
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Coba {BRAND_NAME} versi Free Rp0 di HP Android tanpa kartu kredit dan tanpa wajib
            internet saat melayani pembeli.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm font-extrabold">
            <Link
              href="/download"
              className="btn-primary-stamp inline-flex min-h-11 items-center px-5 py-2.5"
            >
              Download APK Gratis
            </Link>
            <Link
              href="/fitur"
              className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card px-5 py-2.5 text-foreground hover:bg-secondary"
            >
              Lihat fitur lengkap
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
