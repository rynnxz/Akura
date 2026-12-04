import type { MetadataRoute } from 'next'
import {
  SITE_URL,
  AI_CRAWLER_POLICY,
  AI_SEARCH_CRAWLERS,
  AI_TRAINING_CRAWLERS,
} from '@/lib/site-config'

const DISALLOWED_PATHS = ['/api/', '/sandbox-payment', '/callback']

export default function robots(): MetadataRoute.Robots {
  const rules: MetadataRoute.Robots['rules'] = [
    {
      userAgent: '*',
      allow: '/',
      disallow: DISALLOWED_PATHS,
    },
  ]

  if (AI_CRAWLER_POLICY === 'allow-search-and-training') {
    for (const bot of [...AI_SEARCH_CRAWLERS, ...AI_TRAINING_CRAWLERS]) {
      rules.push({
        userAgent: bot,
        allow: '/',
        disallow: DISALLOWED_PATHS,
      })
    }
  } else if (AI_CRAWLER_POLICY === 'allow-search-only') {
    for (const bot of AI_SEARCH_CRAWLERS) {
      rules.push({
        userAgent: bot,
        allow: '/',
        disallow: DISALLOWED_PATHS,
      })
    }
    for (const bot of AI_TRAINING_CRAWLERS) {
      rules.push({
        userAgent: bot,
        disallow: '/',
      })
    }
  } else {
    for (const bot of [...AI_SEARCH_CRAWLERS, ...AI_TRAINING_CRAWLERS]) {
      rules.push({
        userAgent: bot,
        disallow: '/',
      })
    }
  }

  return {
    rules,
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
