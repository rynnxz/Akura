import type { Metadata } from 'next'
import { LenisProvider } from '@/motion/lenis-provider'
import { Navbar } from '@/components/akura/navbar'
import { HeroScene } from '@/components/scenes/hero-scene'
import { StoryScene } from '@/components/scenes/story-scene'
import { AppScreens } from '@/components/scenes/app-screens'
import { BusinessPickerScene } from '@/components/scenes/business-picker-scene'
import { PricingScene } from '@/components/scenes/pricing-scene'
import { DownloadWaitlistScene } from '@/components/scenes/download-waitlist-scene'
import { AboutAkuraStrip } from '@/components/scenes/about-akura-strip'
import { BusinessContactScene } from '@/components/scenes/business-contact-scene'
import { FaqFooterScene } from '@/components/scenes/faq-footer-scene'
import { JsonLd } from '@/components/seo/json-ld'
import { landingFaqItems } from '@/content/faq'
import { BRAND_NAME } from '@/lib/site-config'
import {
  buildPageMetadata,
  buildSoftwareApplicationSchema,
  buildFaqPageSchema,
} from '@/lib/seo'

export const metadata: Metadata = buildPageMetadata({
  title: `${BRAND_NAME} | Aplikasi Kasir Offline Gratis untuk UMKM`,
  useAbsoluteTitle: true,
  description:
    'Aplikasi kasir offline Android untuk warung, warkop, dan UMKM. Catat jualan, scan barcode, Split Bill, shift, dan laba-rugi tanpa internet. Gratis.',
  path: '/',
})

const homeFaqSchema = buildFaqPageSchema(
  landingFaqItems.map((item) => ({
    question: item.question.id,
    answer: item.answer.id,
  }))
)

export default function Page() {
  return (
    <LenisProvider>
      <JsonLd data={buildSoftwareApplicationSchema()} />
      <JsonLd data={homeFaqSchema} />
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main>
          {/* Scene 1: Hero + Single-Interaction WiFi Switch & Emerging Receipt */}
          <HeroScene />
          {/* Scene 2: Pinned 5-Beat Scroll Story (Sticky on Mobile, Static on Reduced Motion) */}
          <StoryScene />
          {/* Scene 3: "Usahamu apa?" 4-Chip Interactive Picker */}
          <BusinessPickerScene />
          <AppScreens />
          {/* Scene 4: 3 Serrated Receipt Pricing Tickets */}
          <PricingScene />
          {/* Scene 5: APK Download + Compact 2-Field Waitlist Form */}
          <DownloadWaitlistScene />
          {/* GEO Definition Strip: "Apa itu AKURA POS?" */}
          <AboutAkuraStrip />
          {/* Business Information, Operational Address, Support & Duitku Sandbox Entry */}
          <BusinessContactScene />
          {/* Scene 6: 5 Closed FAQs (SSR-rendered) + Unified Footer */}
          <FaqFooterScene showAllFaqLink />
        </main>
      </div>
    </LenisProvider>
  )
}
