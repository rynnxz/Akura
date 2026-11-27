import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

const rootDir = process.cwd()

const validRoutes = new Set([
  '/',
  '/harga',
  '/lisensi',
  '/rilis',
  '/changelog',
  '/privacy',
  '/terms',
])

const validLandingAnchors = new Set([
  '#top',
  '#cerita',
  '#usaha',
  '#harga',
  '#download',
  '#waitlist',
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

test('all required pages, SEO routes, and API endpoints exist', () => {
  const requiredFiles = [
    'app/page.tsx',
    'app/layout.tsx',
    'app/not-found.tsx',
    'app/harga/page.tsx',
    'app/lisensi/page.tsx',
    'app/rilis/page.tsx',
    'app/changelog/page.tsx',
    'app/privacy/page.tsx',
    'app/terms/page.tsx',
    'app/sitemap.ts',
    'app/robots.ts',
    'app/opengraph-image.tsx',
    'app/api/waitlist/route.ts',
    'public/logo-akura.png',
    'public/favicon.png',
  ]

  for (const relPath of requiredFiles) {
    const full = path.join(rootDir, relPath)
    assert.ok(fs.existsSync(full), `Required file missing: ${relPath}`)
  }
})

test('all internal links and landing anchors resolve to existing pages and section IDs', () => {
  const files = [
    ...walkFiles(path.join(rootDir, 'app')),
    ...walkFiles(path.join(rootDir, 'components', 'akura')),
    ...walkFiles(path.join(rootDir, 'components', 'scenes')),
    ...walkFiles(path.join(rootDir, 'components', 'app-preview')),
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
