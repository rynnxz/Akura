import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { brandConfig } from '../config/brand.ts'
import { useCasePages } from '../content/use-cases.ts'
import { blogPosts } from '../content/blog.ts'

const rootDir = process.cwd()

const validRoutes = new Set([
  '/',
  '/fitur',
  '/harga',
  '/lisensi',
  '/faq',
  '/download',
  '/bandingkan',
  '/rilis',
  '/changelog',
  '/blog',
  '/sandbox-payment',
  '/llms.txt',
  '/llms-full.txt',
  '/privacy',
  '/terms',
  ...useCasePages.map((uc) => `/untuk/${uc.slug}`),
  ...blogPosts.map((post) => `/blog/${post.slug}`),
])

const validLandingAnchors = new Set([
  '#top',
  '#cerita',
  '#usaha',
  '#harga',
  '#download',
  '#waitlist',
  '#tentang',
  '#kontak',
  '#faq',
])

function walkFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const out: string[] = []
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) out.push(...walkFiles(full))
    else if (e.name.endsWith('.ts') || e.name.endsWith('.tsx')) out.push(full)
  }
  return out
}

function relativeLuminance(hex: string): number {
  const clean = hex.replace('#', '')
  const r = parseInt(clean.slice(0, 2), 16) / 255
  const g = parseInt(clean.slice(2, 4), 16) / 255
  const b = parseInt(clean.slice(4, 6), 16) / 255
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b)
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = relativeLuminance(hex1)
  const l2 = relativeLuminance(hex2)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}

test('all required pages, SEO/GEO routes, and API endpoints exist', () => {
  const requiredFiles = [
    'app/page.tsx',
    'app/layout.tsx',
    'app/not-found.tsx',
    'app/fitur/page.tsx',
    'app/harga/page.tsx',
    'app/lisensi/page.tsx',
    'app/faq/page.tsx',
    'app/download/page.tsx',
    'app/bandingkan/page.tsx',
    'app/untuk/[slug]/page.tsx',
    'app/blog/page.tsx',
    'app/blog/[slug]/page.tsx',
    'app/rilis/page.tsx',
    'app/changelog/page.tsx',
    'app/privacy/page.tsx',
    'app/terms/page.tsx',
    'app/sandbox-payment/page.tsx',
    'app/sitemap.ts',
    'app/robots.ts',
    'app/manifest.ts',
    'app/opengraph-image.tsx',
    'app/api/waitlist/route.ts',
    'app/api/payments/duitku/methods/route.ts',
    'app/api/payments/duitku/create/route.ts',
    'app/api/payments/duitku/callback/route.ts',
    'app/api/payments/duitku/status/route.ts',
    'lib/duitku.ts',
    'lib/duitku-store.ts',
    'lib/duitku-callback.ts',
    'config/duitku-sandbox.ts',
    'lib/site-config.ts',
    'lib/seo.ts',
    'components/seo/json-ld.tsx',
    'components/seo/breadcrumbs.tsx',
    'public/llms.txt',
    'public/llms-full.txt',
    'public/logo-akura.png',
    'public/favicon.png',
  ]

  for (const relPath of requiredFiles) {
    const full = path.join(rootDir, relPath)
    assert.ok(fs.existsSync(full), `Required file missing: ${relPath}`)
  }
})

test('GEO llms.txt and llms-full.txt stay consistent with brandConfig', () => {
  for (const relPath of ['public/llms.txt', 'public/llms-full.txt']) {
    const content = fs.readFileSync(path.join(rootDir, relPath), 'utf8')
    assert.ok(content.includes(brandConfig.productName), `${relPath} must mention ${brandConfig.productName}`)
    assert.ok(content.includes(brandConfig.siteUrl), `${relPath} must mention ${brandConfig.siteUrl}`)
    assert.ok(content.includes(brandConfig.download.apkUrl), `${relPath} must include APK download URL`)
    assert.ok(!content.includes('\u2014'), `${relPath} must not contain em-dash`)
  }
})

test('all use-case and blog titles/descriptions stay within SEO length targets', () => {
  const suffixLen = ` | ${brandConfig.productName}`.length
  for (const uc of useCasePages) {
    assert.ok(
      uc.seoTitle.length + suffixLen <= 60,
      `Use-case title too long (${uc.seoTitle.length + suffixLen} > 60): ${uc.slug}`
    )
    assert.ok(
      uc.seoDescription.length <= 155,
      `Use-case description too long (${uc.seoDescription.length} > 155): ${uc.slug}`
    )
  }
  for (const post of blogPosts) {
    assert.ok(
      post.seoTitle.length + suffixLen <= 60,
      `Blog title too long (${post.seoTitle.length + suffixLen} > 60): ${post.slug}`
    )
    assert.ok(
      post.seoDescription.length <= 155,
      `Blog description too long (${post.seoDescription.length} > 155): ${post.slug}`
    )
  }
})

test('all internal links and landing anchors resolve to existing pages and section IDs', () => {
  const files = [
    ...walkFiles(path.join(rootDir, 'app')),
    ...walkFiles(path.join(rootDir, 'components', 'akura')),
    ...walkFiles(path.join(rootDir, 'components', 'scenes')),
    ...walkFiles(path.join(rootDir, 'components', 'app-preview')),
    ...walkFiles(path.join(rootDir, 'components', 'seo')),
  ]

  const hrefRegex = /href=["']([^"']+)["']/g

  for (const file of files) {
    const rel = path.relative(rootDir, file)
    const content = fs.readFileSync(file, 'utf8')
    let match: RegExpExecArray | null
    while ((match = hrefRegex.exec(content)) !== null) {
      const href = match[1]
      if (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:')) {
        continue
      }
      if (href.startsWith('/#')) {
        const anchor = href.slice(1)
        assert.ok(
          validLandingAnchors.has(anchor),
          `Broken landing anchor "${href}" in ${rel}`
        )
      } else if (href.startsWith('#')) {
        assert.ok(
          validLandingAnchors.has(href),
          `Broken hash anchor "${href}" in ${rel}`
        )
      } else if (href.startsWith('/')) {
        const routeOnly = href.split('#')[0]
        assert.ok(
          validRoutes.has(routeOnly),
          `Broken internal route "${href}" in ${rel}`
        )
      }
    }
  }
})

test('AKURA theme tokens maintain readable contrast in both themes', () => {
  const css = fs.readFileSync(path.join(rootDir, 'app/globals.css'), 'utf8')
  for (const selector of [':root {', '.night-warkop {']) {
    const block = css.split(selector)[1].split('}')[0]
    const tokens = new Map(Array.from(block.matchAll(/--([\w-]+): (#[\da-fA-F]{6});/g), match => [match[1], match[2]]))
    if (selector === ':root {') assert.equal(tokens.get('primary'), '#7C3AED')
    for (const [fg, bg] of [['foreground', 'background'], ['muted-foreground', 'card'], ['primary-foreground', 'primary'], ['primary', 'background'], ['accent-foreground', 'accent'], ['status-success', 'card']]) {
      const ratio = contrastRatio(tokens.get(fg)!, tokens.get(bg)!)
      assert.ok(ratio >= 4.5, selector + ' ' + fg + '/' + bg + ' contrast ' + ratio)
    }
  }
})
