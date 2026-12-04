import { brandConfig } from '../config/brand.ts'

/**
 * Single source of truth untuk konfigurasi situs, SEO, GEO, dan rebrand.
 * Seluruh nilai brand diambil dari config/brand.ts agar pergantian nama brand
 * atau domain cukup diubah di satu lokasi.
 */
export const SITE_URL = brandConfig.siteUrl
export const SITE_DOMAIN = brandConfig.domain
export const BRAND_NAME = brandConfig.productName
export const BRAND_SHORT_NAME = brandConfig.brandName
export const BRAND_TAGLINE = brandConfig.taglineShort.id
export const BRAND_TAGLINE_EN = brandConfig.taglineShort.en
export const BRAND_DESCRIPTION =
  'Aplikasi kasir offline-first Android untuk UMKM Indonesia: warung kelontong, warkop, kedai kopi, dan pedagang kecil. Gratis mulai Rp0 tanpa internet.'

export const DOWNLOAD_APK_URL = brandConfig.download.apkUrl
export const APP_VERSION = brandConfig.download.version
export const APP_RELEASE_DATE_ISO = brandConfig.download.releaseDateISO
export const SITE_UPDATED_ISO = '2026-12-04'
export const CREATOR_NAME = brandConfig.creator.name

export const SOCIAL_SAME_AS: string[] = [
  brandConfig.contact.instagramUrl,
  brandConfig.contact.linkedinUrl,
  brandConfig.contact.githubUrl,
].filter((url): url is string => Boolean(url && url.trim().length > 0))

/**
 * Kebijakan crawler AI untuk app/robots.ts.
 * Ubah satu variabel ini bila ingin mengubah izin crawler AI:
 * - 'allow-search-and-training': Izinkan crawler pencarian AI & pelatihan model
 *   (maksimal keterkutipan di ChatGPT, Gemini, Perplexity, Claude, AI Overviews).
 * - 'allow-search-only': Izinkan crawler pencarian/sitasi (OAI-SearchBot,
 *   Claude-SearchBot, PerplexityBot), blokir crawler pelatihan (GPTBot,
 *   ClaudeBot, Google-Extended, Applebot-Extended, CCBot).
 * - 'disallow-all': Blokir seluruh crawler AI yang terdaftar.
 */
export type AiCrawlerPolicy =
  | 'allow-search-and-training'
  | 'allow-search-only'
  | 'disallow-all'

export const AI_CRAWLER_POLICY: AiCrawlerPolicy = 'allow-search-and-training'

export const AI_SEARCH_CRAWLERS = [
  'OAI-SearchBot',
  'Claude-SearchBot',
  'PerplexityBot',
] as const

export const AI_TRAINING_CRAWLERS = [
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
] as const

export function absoluteUrl(path: string): string {
  if (!path || path === '/') return SITE_URL
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}
