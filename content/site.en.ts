import type { TranslationKey } from './site.id.ts'

export const siteEn: Record<TranslationKey, string> = {
  // Navigation & Header (3 links + language + CTA)
  'nav.pricing': 'Pricing',
  'nav.license': 'License',
  'nav.releases': 'Releases',
  'nav.downloadCta': 'Download',
  'nav.menuButton': 'Menu',
  'nav.closeMenu': 'Close',
  'nav.themeLight': 'Light',
  'nav.themeDark': 'Dark',
  'nav.langSwitch': 'Switch language to Indonesian',

  // Scene 1: Hero (<= 8 words title, <= 16 words support, 1 WiFi switch interaction)
  'hero.title': 'The cashier that runs when shop WiFi dies',
  'hero.subtitle': 'Ring up sales, split bills, close shifts, see net profit. All without internet.',
  'hero.primaryCta': 'Download free',
  'hero.secondaryCta': 'See pricing',
  'hero.microLine': 'Android • Free forever • No card',
  'hero.wifiSwitchLabel': 'WiFi Switch',
  'hero.wifiStateOn': 'WiFi',
  'hero.wifiStateOff': 'Offline',
  'hero.receiptStamp': 'SAVED ON PHONE',

  // Scene 2: Story Scroll (5 Beats)
  'story.skipLink': 'Skip story',
  'story.beatLabel': 'Counter Story',

  // Scene 3: Usahamu apa? (4 chips)
  'usaha.title': 'What is your shop?',

  // Scene 4: Pricing (3 serrated tickets)
  'pricing.title': 'Start free. Upgrade when needed',
  'pricing.periodToggleLabel': 'Pro period',
  'pricing.equivalentPerMonth': 'Equiv.',
  'pricing.perMonthUnit': '/mo',
  'pricing.saveBadgePrefix': 'Save',
  'pricing.statusAvailable': 'Available',
  'pricing.statusPreview': 'Preview',
  'pricing.statusWaitlist': 'Waitlist',
  'pricing.ctaAvailable': 'Download Free',
  'pricing.ctaPreview': 'Join Pro waitlist',
  'pricing.ctaWaitlist': 'Join license waitlist',
  'pricing.freeForeverSuffix': 'forever',
  'pricing.licenseOneTimeSuffix': 'pay once • 1 device',
  'pricing.trustLine': 'Purchases and plan changes are closed during the internal release.',
  'pricing.compareLink': 'Full comparison',
  'pricing.aiTokenLine': 'Ask AI, top up from Rp15,000',
  'pricing.licenseGetsTitle': 'What You Get with License:',
  'pricing.licenseDoesNotGetTitle': 'Frozen Version Limits (Not Included):',
  'pricing.licenseExtraDeviceNote': 'Additional device in the same store:',
  'pricing.licenseDetailLink': 'Learn how offline activation & License terms work',
  'pricing.matrixTitle': 'Complete Feature Comparison Table (Free vs Pro vs License)',
  'pricing.matrixSubtitle': 'Detailed allowances and limits across every plan.',
  'pricing.matrixColFeature': 'Feature & Policy',
  'pricing.matrixColFree': 'Free (Rp0)',
  'pricing.matrixColPro': 'Prepaid Pro',
  'pricing.matrixColLicense': 'License (Pay Once)',

  // Scene 5: Download + Waitlist
  'download.title': 'Try it at your counter today',
  'download.subtitle': 'Android. Free. No card.',
  'download.downloadApkBtn': 'Download APK',
  'download.changelogLink': 'Releases',
  'download.installStep1': 'Download APK file',
  'download.installStep2': 'Allow browser install',
  'download.installStep3': 'Open and sell',
  'download.playStoreBadge': 'Play Store: Soon',

  // Waitlist Form (2 required fields + plan chips + collapsible details)
  'waitlist.title': 'Pro & License waitlist',
  'waitlist.nameLabel': 'Name',
  'waitlist.namePlaceholder': 'Hendra',
  'waitlist.whatsappLabel': 'WhatsApp',
  'waitlist.whatsappPlaceholder': '081234567890',
  'waitlist.planInterestLabel': 'Plan',
  'waitlist.chipProTrial': 'Prepaid Pro',
  'waitlist.chipProYearly': 'Pro Yearly',
  'waitlist.chipLicense': 'License Rp449k',
  'waitlist.moreDetailsBtn': '+ add details',
  'waitlist.hideDetailsBtn': '- hide details',
  'waitlist.businessTypeLabel': 'Business type',
  'waitlist.businessTypeWarkop': 'Warkop / Hangout Spot',
  'waitlist.businessTypeCoffee': 'Coffee Shop / Beverage Booth',
  'waitlist.businessTypeEatery': 'Small Eatery / Food Stall',
  'waitlist.businessTypeWholesale': 'Wholesale / Grocery Store',
  'waitlist.businessTypeOther': 'Other Small Business',
  'waitlist.notesLabel': 'Cashier device (optional)',
  'waitlist.notesPlaceholder': 'Android phone / offline Windows PC',
  'waitlist.submitBtn': 'Save Waitlist',
  'waitlist.submittingBtn': 'Saving...',
  'waitlist.directWaBtn': 'WhatsApp',
  'waitlist.errNameRequired': 'Enter your name (at least 2 characters).',
  'waitlist.errWhatsappInvalid': 'Enter a valid WhatsApp number (8-15 digits).',
  'waitlist.errUnavailable': 'Your request could not be saved. Please retry or contact us through WhatsApp.',
  'waitlist.errGeneric': 'Could not save. Please use the WhatsApp button.',
  'waitlist.successTitle': 'Saved to waitlist',
  'waitlist.successDesc': 'We will message your WhatsApp as soon as your slot opens.',
  'waitlist.sendWaConfirmationBtn': 'Send WhatsApp Message Now',
  'waitlist.resetBtn': 'Register another',

  // Scene 6: FAQ (5 items closed) + Minimal Footer
  'faq.title': 'Quick questions',
  'footer.copyrightSuffix': 'Prices are non-binding until full commercial billing launch.',

  // Subpage: /harga
  'pricingPage.title': 'Full Plan Comparison & AI Tokens',
  'pricingPage.subtitle': 'Complete breakdown of Free, 3-period Pro, one-time License, safe downgrade rules, and retail AI Token packs.',
  'pricingPage.downgradePolicyTitle': 'Your Register Never Locks When a Subscription Ends',
  'pricingPage.downgradePolicyBody': 'When your Pro period ends, the app simply returns to Free rules. Every product you already created (even hundreds of items) stays intact and sellable at checkout every day.',
  'pricingPage.tokenAiTitle': 'Pay-As-You-Go AI Tokens (No Subscription Required)',
  'pricingPage.tokenAiSubtitle': 'Ask AI analyzes your store actual sales and stock movements. When offline, the app still shows local statistical summaries without deducting tokens.',
  'pricingPage.freeBadge': 'Free: 5 welcome Tokens',
  'pricingPage.proBadge': 'Pro: +10 Tokens/month',
  'pricingPage.licenseBadge': 'License: Top up retail when online',
  'pricingPage.tokensUnit': 'Tokens',

  // Subpage: /lisensi
  'licensePage.title': 'Pay once, use forever, no internet required',
  'licensePage.subtitle': 'Built for wholesale stores, grocery counters, and shops running older PCs/laptops without daily WiFi.',
  'licensePage.backHome': 'Back to Home',
  'licensePage.internalStatus': 'Active licenses remain valid. Purchases and plan changes are closed during the internal release.',
  'licensePage.policyTitle': 'Included vs Not Included (Frozen LTS Version)',
  'licensePage.faqTitle': 'License FAQ',

  // Subpage: /rilis (/changelog)
  'changelogPage.title': 'Application Release Notes',
  'changelogPage.subtitle': 'What improved, why it matters for your store data safety, and current version status.',
  'changelogPage.limitationsTitle': 'Current Feature Status & Boundaries:',

  // Legal & 404
  'legal.todoBanner': 'Privacy and terms framework for the Prototype Release stage. Formal legal entity details will be populated prior to commercial billing.',
  'notFound.code': 'RECEIPT #404',
  'notFound.title': 'Page not found at this counter',
  'notFound.desc': 'The link may contain a typo or has moved.',
  'notFound.backBtn': 'Return Home',
}
