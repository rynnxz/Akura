import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Download } from 'lucide-react'
import { Navbar } from '@/components/akura/navbar'
import { Footer } from '@/components/akura/footer'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { JsonLd } from '@/components/seo/json-ld'
import { blogPosts, getBlogPostBySlug } from '@/content/blog'
import { BRAND_NAME } from '@/lib/site-config'
import {
  buildPageMetadata,
  buildBlogPostingSchema,
  buildFaqPageSchema,
} from '@/lib/seo'

interface BlogPostRouteProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: BlogPostRouteProps): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) {
    return {
      title: 'Artikel Tidak Ditemukan',
      robots: { index: false, follow: false },
    }
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    type: 'article',
    keywords: post.keywords,
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  })
}

export default async function BlogPostPage({ params }: BlogPostRouteProps) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)
  if (!post) notFound()

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <JsonLd
        data={buildBlogPostingSchema({
          slug: post.slug,
          title: post.h1,
          description: post.seoDescription,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          category: post.category,
          keywords: post.keywords,
        })}
      />
      {post.faqs.length > 0 && <JsonLd data={buildFaqPageSchema(post.faqs)} />}

      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <Breadcrumbs
          items={[
            { name: 'Beranda', path: '/' },
            { name: 'Blog UMKM', path: '/blog' },
            { name: post.seoTitle, path: `/blog/${post.slug}` },
          ]}
        />

        <article>
          <header className="border-b-2 border-border-strong pb-6">
            <div className="flex flex-wrap items-center gap-2 font-tabular text-xs font-bold text-muted-foreground">
              <span className="border border-border-strong bg-secondary px-2 py-0.5 text-foreground">
                {post.category}
              </span>
              <span>•</span>
              <time dateTime={post.updatedAt}>Terakhir diperbarui: {post.updatedLabel}</time>
              <span>•</span>
              <span>{post.readingMinutes} menit baca</span>
            </div>

            <h1 className="mt-3 font-display text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {post.h1}
            </h1>

            <p className="mt-4 border-l-4 border-primary bg-secondary/50 p-4 text-sm font-medium leading-relaxed text-foreground sm:text-base">
              {post.directAnswer}
            </p>
          </header>

          <div className="mt-8 space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {section.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm leading-relaxed text-foreground sm:text-base">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-baseline gap-2.5">
                        <span className="font-tabular text-xs font-extrabold text-primary">
                          0{idx + 1}
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.table && (
                  <div className="comparison-table-region receipt-surface mt-5">
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                      <thead className="border-b-2 border-border-strong bg-secondary">
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} scope="col" className="px-4 py-3 font-extrabold text-foreground">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {section.table.rows.map((row, rowIdx) => (
                          <tr key={rowIdx}>
                            {row.map((cell, cellIdx) => (
                              <td
                                key={cellIdx}
                                className={`px-4 py-3 ${
                                  cellIdx === 0 ? 'font-bold text-foreground' : 'text-muted-foreground'
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Article FAQ */}
          {post.faqs.length > 0 && (
            <section className="mt-10 border-t-2 border-border-strong pt-8">
              <h2 className="font-display text-xl font-extrabold text-foreground sm:text-2xl">
                Pertanyaan singkat terkait topik ini
              </h2>
              <div className="mt-4 space-y-3">
                {post.faqs.map((faq) => (
                  <div key={faq.question} className="receipt-surface p-5">
                    <h3 className="font-display text-base font-extrabold text-foreground">
                      {faq.question}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* CTA & Internal Links */}
          <aside className="receipt-surface mt-10 p-6">
            <h2 className="font-display text-lg font-extrabold text-foreground">
              Coba praktik langsung dengan {BRAND_NAME}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Mulai gratis Rp0 di HP Android tanpa internet dan tanpa kartu kredit.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href="/download"
                className="btn-primary-stamp inline-flex min-h-11 items-center gap-2 px-5 py-2.5 text-sm font-extrabold"
              >
                <Download className="size-4" aria-hidden="true" />
                <span>Download APK Gratis</span>
              </Link>
              {post.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex min-h-11 items-center border-2 border-border-strong bg-card px-4 py-2 text-xs font-extrabold text-foreground hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </aside>

          {/* Other Blog Posts */}
          <section className="mt-10 border-t-2 border-dashed border-border-strong pt-8">
            <h2 className="font-display text-lg font-extrabold text-foreground">
              Baca panduan UMKM lainnya
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-bold">
              {otherPosts.map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/blog/${other.slug}`}
                    className="text-primary underline underline-offset-4 hover:opacity-80"
                  >
                    {other.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  )
}
