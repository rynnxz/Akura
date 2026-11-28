import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { brandConfig, buildWhatsAppUrl } from '../config/brand.ts'
import {
  pricingConfig,
  calculateMonthlyEquivalent,
  calculateSavingsPercentage,
  getProPeriodSummary,
  formatIDR,
} from '../content/pricing.ts'

test('brandConfig centralizes brand identity, official logo, and contact info', () => {
  assert.equal(brandConfig.brandName, 'AKURA POS')
  assert.equal(brandConfig.productName, 'AKURA POS')
  assert.equal(brandConfig.domain, 'www.akura.my.id')
  assert.equal(brandConfig.siteUrl, 'https://www.akura.my.id')
  assert.equal(brandConfig.backupExtension, '.akura')
  assert.equal(brandConfig.license.deviceCodePrefix, 'AKR-DEV')
  assert.equal(brandConfig.license.activationPrefix, 'AKR1')
  assert.equal(brandConfig.storage.driveScope, 'drive.file')
  assert.equal(brandConfig.logo.src, '/logo-akura.png')
  assert.equal(brandConfig.contact.whatsappDisplay, '0838-0337-5030')
  assert.equal(brandConfig.contact.whatsappNumber, '6283803375030')
  assert.equal(brandConfig.download.version, '1.0.14')
  assert.equal(brandConfig.download.buildNumber, 14)
  assert.equal(brandConfig.download.playStoreStatus, 'coming_soon')
  assert.equal(brandConfig.features.showTestimonials, false)
  assert.equal(brandConfig.founderStory.enabled, false)

  const waLink = buildWhatsAppUrl('Halo tim AKURA POS')
  assert.ok(waLink.startsWith('https://wa.me/6283803375030?text='))
})

test('calculateMonthlyEquivalent and calculateSavingsPercentage compute from raw numbers', () => {
  assert.equal(calculateMonthlyEquivalent(49000, 1), 49000)
  assert.equal(calculateMonthlyEquivalent(249000, 6), 41500)
  assert.equal(calculateMonthlyEquivalent(450000, 12), 37500)

  assert.equal(calculateSavingsPercentage(49000, 49000, 1), 0)
  assert.equal(calculateSavingsPercentage(49000, 249000, 6), 15)
  assert.equal(calculateSavingsPercentage(49000, 450000, 12), 23)
})

test('getProPeriodSummary derives monthly equivalent, savings, and highlight flag dynamically', () => {
  const sixMonths = getProPeriodSummary('sixMonths')
  assert.equal(sixMonths.priceIDR, 249000)
  assert.equal(sixMonths.monthlyEquivalentIDR, 41500)
  assert.equal(sixMonths.savingsPercent, 15)
  assert.equal(sixMonths.isHighlighted, false)

  const yearly = getProPeriodSummary('yearly')
  assert.equal(yearly.priceIDR, 450000)
  assert.equal(yearly.monthlyEquivalentIDR, 37500)
  assert.equal(yearly.savingsPercent, 23)
  assert.equal(yearly.isHighlighted, true)
})

test('pricingConfig matches Doc 15 structure, statuses, early-bird, and 3 AI token packs', () => {
  assert.equal(pricingConfig.tiers.free.status, 'available')
  assert.equal(pricingConfig.tiers.pro.status, 'preview')
  assert.equal(pricingConfig.tiers.license.status, 'waitlist')
  assert.equal(pricingConfig.aiToken.status, 'preview')
  assert.equal(pricingConfig.tiers.pro.highlightedPeriod, 'yearly')

  assert.equal(pricingConfig.tiers.license.regularPriceIDR, 599000)
  assert.equal(pricingConfig.tiers.license.earlyBird.enabled, true)
  assert.equal(pricingConfig.tiers.license.earlyBird.priceIDR, 449000)
  assert.equal(pricingConfig.tiers.license.earlyBird.quotaTotal, 100)
  assert.equal(pricingConfig.tiers.license.earlyBird.durationDays, 30)
  assert.equal(pricingConfig.tiers.license.extraDevicePriceIDR, 199000)

  assert.equal(pricingConfig.aiToken.packages.length, 3)
  assert.deepEqual(
    pricingConfig.aiToken.packages.map((p) => ({ tokens: p.tokens, priceIDR: p.priceIDR })),
    [
      { tokens: 20, priceIDR: 15000 },
      { tokens: 50, priceIDR: 29000 },
      { tokens: 120, priceIDR: 59000 },
    ]
  )

  assert.equal(pricingConfig.comparisonMatrix.length, 15)
  assert.equal(formatIDR(49000), 'Rp49.000')
  assert.equal(formatIDR(0), 'Rp0')
})

test('AUD-01 consistency: web claims match Flutter reality and obsolete SETUP.md is removed', () => {
  const rootDir = process.cwd()
  assert.equal(
    fs.existsSync(path.join(rootDir, 'SETUP.md')),
    false,
    'Obsolete SETUP.md with legacy email must be removed'
  )

  const privacySrc = fs.readFileSync(path.join(rootDir, 'app/privacy/page.tsx'), 'utf8')
  assert.ok(!privacySrc.includes('drive.appdata'), 'Privacy page must not claim unused drive.appdata scope')
  assert.ok(privacySrc.includes('driveScope'), 'Privacy page must source Drive scope from brandConfig')

  const layoutSrc = fs.readFileSync(path.join(rootDir, 'app/layout.tsx'), 'utf8')
  assert.ok(!layoutSrc.includes('Windows 10/11'), 'JSON-LD must not claim Windows 10/11 while windowsStatus is waitlist')

  const pricingSrc = fs.readFileSync(path.join(rootDir, 'content/pricing.ts'), 'utf8')
  assert.ok(!pricingSrc.toLowerCase().includes('logo toko sendiri'), 'Pricing must not claim shop logo upload on receipts yet')
  assert.ok(!pricingSrc.toLowerCase().includes('tidak hangus'), 'Pricing must use 12-month AI token validity policy')
  assert.ok(pricingSrc.includes('12 bulan'), 'Pricing must state 12-month AI token validity in ID')
  assert.ok(pricingSrc.includes('12 months'), 'Pricing must state 12-month AI token validity in EN')
  assert.ok(pricingSrc.includes('Lisensi Resmi'), 'Pricing must transparently disclose Lisensi Resmi receipt identity line')
})
