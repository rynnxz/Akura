import test from 'node:test'
import assert from 'node:assert/strict'
import { siteId } from '../content/site.id.ts'
import { siteEn } from '../content/site.en.ts'
import {
  storyBeats,
  businessChoices,
  landingPricingCards,
  featuresContent,
  merchantProblems,
  targetSegments,
} from '../content/features.ts'
import { landingFaqItems, faqItems, licenseFaqItems } from '../content/faq.ts'
import { changelogReleases } from '../content/changelog.ts'
import { pricingConfig } from '../content/pricing.ts'
import { brandConfig } from '../config/brand.ts'

function collectAllStrings(obj: unknown, path = 'root'): Array<{ path: string; value: string }> {
  if (typeof obj === 'string') {
    return [{ path, value: obj }]
  }
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => collectAllStrings(item, `${path}[${idx}]`))
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) => collectAllStrings(v, `${path}.${k}`))
  }
  return []
}

function countWords(text: string): number {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && !/^[•→/|+-]+$/.test(w)).length
}

test('site.id and site.en have identical keys and zero empty strings', () => {
  const idKeys = Object.keys(siteId).sort()
  const enKeys = Object.keys(siteEn).sort()

  assert.deepEqual(idKeys, enKeys, 'Translation keys between site.id and site.en must match 100%')

  for (const key of idKeys) {
    const idVal = siteId[key as keyof typeof siteId]
    const enVal = siteEn[key as keyof typeof siteEn]
    assert.ok(idVal && idVal.trim().length > 0, `Empty ID translation for key: ${key}`)
    assert.ok(enVal && enVal.trim().length > 0, `Empty EN translation for key: ${key}`)
  }
})

test('all content modules contain non-empty strings and zero em-dashes (R-02)', () => {
  const allEntries = [
    ...collectAllStrings(siteId, 'siteId'),
    ...collectAllStrings(siteEn, 'siteEn'),
    ...collectAllStrings(storyBeats, 'storyBeats'),
    ...collectAllStrings(businessChoices, 'businessChoices'),
    ...collectAllStrings(landingPricingCards, 'landingPricingCards'),
    ...collectAllStrings(landingFaqItems, 'landingFaqItems'),
    ...collectAllStrings(featuresContent, 'featuresContent'),
    ...collectAllStrings(merchantProblems, 'merchantProblems'),
    ...collectAllStrings(targetSegments, 'targetSegments'),
    ...collectAllStrings(faqItems, 'faqItems'),
    ...collectAllStrings(licenseFaqItems, 'licenseFaqItems'),
    ...collectAllStrings(changelogReleases, 'changelogReleases'),
    ...collectAllStrings(pricingConfig, 'pricingConfig'),
    ...collectAllStrings(brandConfig, 'brandConfig'),
  ]

  for (const entry of allEntries) {
    if (entry.path.startsWith('brandConfig.founderStory')) continue
    assert.ok(entry.value.trim().length > 0, `Empty string at ${entry.path}`)
    assert.ok(
      !entry.value.includes('\u2014'),
      `Forbidden em-dash found at ${entry.path}: "${entry.value}"`
    )
  }
})

test('V2 Content Diet: section headings <= 8 words without trailing period, supporting lines <= 16 words', () => {
  const headingKeys: Array<keyof typeof siteId> = [
    'hero.title',
    'usaha.title',
    'pricing.title',
    'download.title',
    'faq.title',
  ]

  for (const key of headingKeys) {
    for (const [lang, dict] of [
      ['id', siteId],
      ['en', siteEn],
    ] as const) {
      const val = dict[key].trim()
      const wc = countWords(val)
      assert.ok(wc <= 8, `[${lang}] Heading "${key}" has ${wc} words (> 8): "${val}"`)
      assert.ok(!val.endsWith('.'), `[${lang}] Heading "${key}" must not end with a period: "${val}"`)
    }
  }

  const supportKeys: Array<keyof typeof siteId> = ['hero.subtitle', 'download.subtitle']
  for (const key of supportKeys) {
    for (const [lang, dict] of [
      ['id', siteId],
      ['en', siteEn],
    ] as const) {
      const val = dict[key].trim()
      const wc = countWords(val)
      assert.ok(wc <= 16, `[${lang}] Support line "${key}" has ${wc} words (> 16): "${val}"`)
    }
  }

  assert.equal(storyBeats.length, 5, 'Story scene must have 5 beats')
  for (const beat of storyBeats) {
    for (const lang of ['id', 'en'] as const) {
      const title = beat.title[lang].trim()
      const support = beat.support[lang].trim()
      assert.ok(
        countWords(title) <= 6,
        `[${lang}] Story beat "${beat.id}" title > 6 words: "${title}"`
      )
      assert.ok(
        !title.endsWith('.'),
        `[${lang}] Story beat "${beat.id}" title must not end with period: "${title}"`
      )
      assert.ok(
        countWords(support) <= 10,
        `[${lang}] Story beat "${beat.id}" support > 10 words: "${support}"`
      )
    }
  }
})

test('V2 Content Diet: business choices = 4 chips, pricing cards <= 4 bullets, landing FAQ = 5 items', () => {
  assert.equal(businessChoices.length, 4)
  for (const choice of businessChoices) {
    for (const lang of ['id', 'en'] as const) {
      const wc = countWords(choice.oneLiner[lang])
      assert.ok(wc <= 16, `[${lang}] Business choice "${choice.id}" oneLiner > 16 words (${wc})`)
    }
  }

  for (const tier of ['free', 'pro', 'license'] as const) {
    const card = landingPricingCards[tier]
    assert.ok(card.bullets.length <= 4, `Pricing card "${tier}" has > 4 bullets`)
    for (const lang of ['id', 'en'] as const) {
      assert.ok(
        countWords(card.tagline[lang]) <= 10,
        `[${lang}] Pricing card "${tier}" tagline > 10 words`
      )
    }
  }

  assert.equal(landingFaqItems.length, 5, 'Landing FAQ must have exactly 5 questions')
  for (const item of landingFaqItems) {
    for (const lang of ['id', 'en'] as const) {
      const wc = countWords(item.answer[lang])
      assert.ok(wc <= 26, `[${lang}] Landing FAQ "${item.id}" answer too long (${wc} words > 26)`)
    }
  }
})

test('V2 Anti-AI Tells: landing copy contains zero forbidden buzzwords, meta-honesty claims, or internal codes', () => {
  const landingIdStrings = [
    siteId['hero.title'],
    siteId['hero.subtitle'],
    siteId['hero.primaryCta'],
    siteId['hero.secondaryCta'],
    siteId['hero.microLine'],
    siteId['usaha.title'],
    siteId['pricing.title'],
    siteId['pricing.trustLine'],
    siteId['pricing.compareLink'],
    siteId['pricing.aiTokenLine'],
    siteId['download.title'],
    siteId['download.subtitle'],
    siteId['download.installStep1'],
    siteId['download.installStep2'],
    siteId['download.installStep3'],
    siteId['faq.title'],
    ...collectAllStrings(storyBeats).map((s) => s.value),
    ...collectAllStrings(businessChoices).map((s) => s.value),
    ...collectAllStrings(landingPricingCards).map((s) => s.value),
    ...collectAllStrings(landingFaqItems).map((s) => s.value),
  ]
    .join(' ')
    .toLowerCase()

  const forbiddenTerms = [
    'terverifikasi',
    'jujur',
    'tanpa basa-basi',
    'solusi',
    'ekosistem',
    'powerful',
    'seamless',
    'revolusioner',
    'revolutionary',
    'verified',
    'honest',
    'no-nonsense',
    'ecosystem',
    'kasus #',
    'fitur 0',
    'segmen s1',
    'segmen s2',
    'segmen s3',
    'segmen s4',
    'todo:',
    '[todo',
  ]

  for (const term of forbiddenTerms) {
    assert.ok(
      !landingIdStrings.includes(term),
      `Landing copy contains forbidden AI tell or internal code: "${term}"`
    )
  }
})

test('V2 Content Diet: total visible words on landing page <= 350 words in both ID and EN', () => {
  for (const lang of ['id', 'en'] as const) {
    const dict = lang === 'id' ? siteId : siteEn
    const firstChoice = businessChoices[0]

    const visibleLandingSegments = [
      // Header
      brandConfig.brandName,
      dict['nav.pricing'],
      dict['nav.license'],
      dict['nav.releases'],
      dict['nav.downloadCta'],
      // Scene 1: Hero
      dict['hero.title'],
      dict['hero.subtitle'],
      dict['hero.primaryCta'],
      dict['hero.secondaryCta'],
      dict['hero.microLine'],
      // Scene 2: Story 5 Beats (all 5 beat titles + supporting lines)
      dict['story.skipLink'],
      ...storyBeats.flatMap((b) => [b.title[lang], b.support[lang]]),
      // Scene 3: Usahamu apa? (title + 4 chips + active answer)
      dict['usaha.title'],
      ...businessChoices.map((c) => c.chipLabel[lang]),
      firstChoice.planBadge[lang],
      firstChoice.oneLiner[lang],
      firstChoice.ctaLabel[lang],
      // Scene 4: Pricing (title + period toggle + 3 tickets + trust line + 2 links)
      dict['pricing.title'],
      ...(['free', 'pro', 'license'] as const).flatMap((tier) => [
        landingPricingCards[tier].name[lang],
        landingPricingCards[tier].tagline[lang],
        landingPricingCards[tier].ctaLabel[lang],
        ...landingPricingCards[tier].bullets.map((b) => b[lang]),
      ]),
      dict['pricing.trustLine'],
      dict['pricing.compareLink'],
      dict['pricing.aiTokenLine'],
      // Scene 5: Download + Waitlist
      dict['download.title'],
      dict['download.subtitle'],
      dict['download.downloadApkBtn'],
      dict['download.installStep1'],
      dict['download.installStep2'],
      dict['download.installStep3'],
      dict['waitlist.nameLabel'],
      dict['waitlist.whatsappLabel'],
      dict['waitlist.moreDetailsBtn'],
      dict['waitlist.submitBtn'],
      dict['waitlist.directWaBtn'],
      // Scene 6: FAQ (5 closed questions) + Minimal Footer
      dict['faq.title'],
      ...landingFaqItems.map((f) => f.question[lang]),
      dict['footer.copyrightSuffix'],
    ]

    const totalWords = visibleLandingSegments.reduce((sum, seg) => sum + countWords(seg), 0)
    assert.ok(
      totalWords <= 350,
      `[${lang}] Total visible landing words = ${totalWords} (exceeds V2 limit of 350 words)`
    )
  }
})

test('changelogContent excludes internal security posture and build lint details', () => {
  const changelogStrings = collectAllStrings(changelogReleases, 'changelog')
    .map((e) => e.value.toLowerCase())
    .join(' ')

  const forbiddenInternalTerms = [
    'app check enforcement',
    'flutter analyze',
    'reverse engineering',
    'proguard',
    'cleartext',
    'firebase emulator',
  ]

  for (const term of forbiddenInternalTerms) {
    assert.ok(
      !changelogStrings.includes(term),
      `Changelog must not expose internal security/build detail: "${term}"`
    )
  }
})
