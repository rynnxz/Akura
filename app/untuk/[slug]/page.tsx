import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Download } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { useCasePages, getUseCaseBySlug } from '@/content/use-cases'
import { getBlogPostBySlug } from '@/content/blog'
import { BRAND_NAME } from '@/lib/site-config'
import { buildPageMetadata, buildFaqPageSchema } from '@/lib/seo'

interface UseCaseRouteProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return useCasePages.map((page) => ({ slug: page.slug }))
}

export async function generateMetadata({ params }: UseCaseRouteProps): Promise<Metadata> {
  const { slug } = await params
  const data = getUseCaseBySlug(slug)
  if (!data) {
    return {
      title: 'Halaman Tidak Ditemukan',
      robots: { index: false, follow: false },
    }
  }

  return buildPageMetadata({
    title: data.seoTitle,
    description: data.seoDescription,
    path: `/untuk/${data.slug}`,
    keywords: data.keywords,
  })
}

export default async function UseCasePage({ params }: UseCaseRouteProps) {
  const { slug } = await params
  const data = getUseCaseBySlug(slug)
  if (!data) notFound()

  const relatedPosts = data.relatedBlogSlugs
    .map((postSlug) => getBlogPostBySlug(postSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post))

  const otherUseCases = useCasePages.filter((item) => item.slug !== data.slug)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd data={buildFaqPageSchema(data.faqs)} />
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Fitur', path: '/fitur' },
            { name: data.shortName, path: `/untuk/${data.slug}` },
          ]}
        />

        {/* Hero & Direct Answer */}
        <header className="border-b-2 border-border-strong pb-8">
          <h1 className="font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
            {data.h1}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {data.directAnswer}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/download"
              className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-extrabold"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Download {BRAND_NAME} Gratis</span>
            </Link>
            <Link
              href={data.recommendedTier.ctaHref}
              className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card px-5 py-2.5 text-sm font-extrabold text-foreground hover:bg-secondary"
            >
              {data.recommendedTier.ctaLabel}
            </Link>
          </div>
        </header>

        {/* Pain Points & How AKURA Helps */}
        <section className="py-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            {data.painPointsQuestion}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {data.painPoints.map((item) => (
              <article key={item.problem} className="receipt-surface p-5">
                <h3 className="font-display text-base font-extrabold text-foreground">
                  {item.problem}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.howAkuraHelps}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Daily Workflow */}
        <section className="border-t-2 border-border-strong py-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            {data.dailyWorkflowQuestion}
          </h2>
          <ol className="mt-5 space-y-3">
            {data.dailyWorkflow.map((item, idx) => (
              <li key={item.step} className="receipt-surface flex gap-4 p-5">
                <span className="font-tabular text-sm font-extrabold text-primary">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-extrabold text-foreground">
                    {item.step}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Recommended Plan */}
        <section className="border-t-2 border-border-strong py-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            Paket mana yang paling pas untuk {data.shortName.toLowerCase()}?
          </h2>
          <div className="receipt-ticket receipt-zigzag-bottom mt-5 p-6">
            <p className="font-tabular text-xs font-extrabold uppercase text-primary">
              Rekomendasi Paket
            </p>
            <h3 className="mt-1 font-display text-xl font-extrabold text-foreground">
              {data.recommendedTier.name}
            </h3>
            <p className="mt-2 font-tabular text-sm font-bold text-foreground">
              {data.recommendedTier.priceSummary}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {data.recommendedTier.reason}
            </p>
            <p className="receipt-perforation mt-4 pt-4 text-xs leading-relaxed text-muted-foreground">
              {data.honestNote}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t-2 border-border-strong py-10">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-foreground">
            Pertanyaan yang sering ditanyakan pemilik {data.shortName.toLowerCase()}
          </h2>
          <div className="mt-5 space-y-3">
            {data.faqs.map((faq) => (
              <article key={faq.question} className="receipt-surface p-5">
                <h3 className="font-display text-base font-extrabold text-foreground">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Related Blog & Other Use-Cases */}
        <section className="border-t-2 border-dashed border-border-strong pt-8">
          {relatedPosts.length > 0 && (
            <div className="mb-8">
              <h2 className="font-display text-lg font-extrabold text-foreground">
                Panduan terkait untuk usahamu
              </h2>
              <ul className="mt-3 space-y-2 text-sm font-bold">
                {relatedPosts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-primary underline underline-offset-4 hover:opacity-80"
                    >
                      {post.h1}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <h2 className="font-display text-lg font-extrabold text-foreground">
            Lihat jenis usaha UMKM lainnya
          </h2>
          <div className="mt-3 flex flex-wrap gap-2.5 text-xs font-extrabold">
            {otherUseCases.map((item) => (
              <Link
                key={item.slug}
                href={`/untuk/${item.slug}`}
                className="inline-flex min-h-10 items-center border-2 border-border-strong bg-card px-3.5 py-2 text-foreground hover:bg-secondary"
              >
                Kasir {item.shortName}
              </Link>
            ))}
            <Link
              href="/bandingkan"
              className="inline-flex min-h-10 items-center border-2 border-border-strong bg-card px-3.5 py-2 text-foreground hover:bg-secondary"
            >
              Bandingkan Kasir Offline vs Online
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
