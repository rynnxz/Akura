import type { MetadataRoute } from 'next'
import { brandConfig } from '@/config/brand'
import { changelogReleases } from '@/content/changelog'
import { useCasePages } from '@/content/use-cases'
import { blogPosts } from '@/content/blog'
import { SITE_URL, SITE_UPDATED_ISO } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUpdated = new Date(SITE_UPDATED_ISO)
  const legalUpdated = new Date(brandConfig.legal.lastUpdatedISO)
  const latestReleaseDate = new Date(
    changelogReleases[0]?.releaseDateISO ?? brandConfig.download.releaseDateISO
  )
  const latestBlogDate = new Date(
    blogPosts.reduce(
      (latest, post) => (post.updatedAt > latest ? post.updatedAt : latest),
      SITE_UPDATED_ISO
    )
  )

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/fitur`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/harga`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/lisensi`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/download`,
      lastModified: siteUpdated,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/bandingkan`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: siteUpdated,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: latestBlogDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/rilis`,
      lastModified: latestReleaseDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: legalUpdated,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: legalUpdated,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
  ]

  const useCaseRoutes: MetadataRoute.Sitemap = useCasePages.map((uc) => ({
    url: `${SITE_URL}/untuk/${uc.slug}`,
    lastModified: siteUpdated,
    changeFrequency: 'monthly',
    priority: 0.85,
  }))

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [...staticRoutes, ...useCaseRoutes, ...blogRoutes]
}
