import fs from 'node:fs'
import path from 'node:path'
import { siteId } from '../content/site.id.ts'
import { siteEn } from '../content/site.en.ts'
import {
  storyBeats,
  businessChoices,
  landingPricingCards,
} from '../content/features.ts'
import { landingFaqItems, faqItems, licenseFaqItems } from '../content/faq.ts'
import { changelogReleases } from '../content/changelog.ts'
import { pricingConfig } from '../content/pricing.ts'
import { useCasePages } from '../content/use-cases.ts'
import { blogPosts } from '../content/blog.ts'
import { brandConfig } from '../config/brand.ts'
import { sandboxTestProducts } from '../config/duitku-sandbox.ts'

function collectStrings(obj: unknown, prefix = 'root'): Array<{ path: string; value: string }> {
  if (typeof obj === 'string') return [{ path: prefix, value: obj }]
  if (Array.isArray(obj)) {
    return obj.flatMap((v, i) => collectStrings(v, `${prefix}[${i}]`))
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) => collectStrings(v, `${prefix}.${k}`))
  }
  return []
}

function walkFiles(dir: string, exts = ['.ts', '.tsx']): string[] {
  if (!fs.existsSync(dir)) return []
  const entries = fs.readdirSync(dir, { withFileTypes: true })
  const results: string[] = []
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath, exts))
    } else if (exts.includes(path.extname(entry.name))) {
      results.push(fullPath)
    }
  }
  return results
}

const errors: string[] = []

// 1. Check key parity between site.id and site.en
const idKeys = new Set(Object.keys(siteId))
const enKeys = new Set(Object.keys(siteEn))

for (const k of idKeys) {
  if (!enKeys.has(k)) errors.push(`Missing key in site.en.ts: "${k}"`)
}
for (const k of enKeys) {
  if (!idKeys.has(k)) errors.push(`Missing key in site.id.ts: "${k}"`)
}

// 2. Check non-empty & zero em-dash across all content
const allContentStrings = [
  ...collectStrings(siteId, 'siteId'),
  ...collectStrings(siteEn, 'siteEn'),
  ...collectStrings(storyBeats, 'storyBeats'),
  ...collectStrings(businessChoices, 'businessChoices'),
  ...collectStrings(landingPricingCards, 'landingPricingCards'),
  ...collectStrings(landingFaqItems, 'landingFaqItems'),
  ...collectStrings(faqItems, 'faqItems'),
  ...collectStrings(licenseFaqItems, 'licenseFaqItems'),
  ...collectStrings(changelogReleases, 'changelogReleases'),
  ...collectStrings(pricingConfig, 'pricingConfig'),
  ...collectStrings(useCasePages, 'useCasePages'),
  ...collectStrings(blogPosts, 'blogPosts'),
  ...collectStrings(brandConfig, 'brandConfig'),
  ...collectStrings(sandboxTestProducts, 'sandboxTestProducts'),
]

for (const item of allContentStrings) {
  if (item.path.startsWith('brandConfig.founderStory')) continue
  if (!item.value || item.value.trim().length === 0) {
    errors.push(`Empty string at ${item.path}`)
  }
  if (item.value.includes('\u2014')) {
    errors.push(`Forbidden em-dash (—) at ${item.path}: "${item.value}"`)
  }
}

// 3. Scan app/ and components/ for literal t('key') calls
const rootDir = process.cwd()
const sourceFiles = [
  ...walkFiles(path.join(rootDir, 'app')),
  ...walkFiles(path.join(rootDir, 'components')),
]

const tCallRegex = /\bt\(\s*['"]([^'"]+)['"]\s*\)/g
for (const file of sourceFiles) {
  const rel = path.relative(rootDir, file)
  const content = fs.readFileSync(file, 'utf8')
  let match: RegExpExecArray | null
  while ((match = tCallRegex.exec(content)) !== null) {
    const key = match[1]
    if (!idKeys.has(key)) {
      errors.push(`Unknown translation key t('${key}') referenced in ${rel}`)
    }
  }
}

if (errors.length > 0) {
  console.error('i18n and content verification FAILED:')
  for (const err of errors) {
    console.error(`  - ${err}`)
  }
  process.exit(1)
}

console.log(
  `i18n verification PASSED: ${idKeys.size} keys verified across ID/EN, ${allContentStrings.length} content strings checked, ${sourceFiles.length} source files scanned.`
)
