import { LenisProvider } from '@/motion/lenis-provider'
import { Navbar } from '@/components/akura/navbar'
import { HeroScene } from '@/components/scenes/hero-scene'
import { StoryScene } from '@/components/scenes/story-scene'
import { AppScreens } from '@/components/scenes/app-screens'
import { BusinessPickerScene } from '@/components/scenes/business-picker-scene'
import { PricingScene } from '@/components/scenes/pricing-scene'
import { DownloadWaitlistScene } from '@/components/scenes/download-waitlist-scene'
import { FaqFooterScene } from '@/components/scenes/faq-footer-scene'

export default function Page() {
  return (
    <LenisProvider>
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
          {/* Scene 6: 5 Closed FAQs + Minimal Footer */}
          <FaqFooterScene />
        </main>
      </div>
    </LenisProvider>
  )
}
