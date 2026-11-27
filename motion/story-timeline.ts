import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export interface StoryTimelineCallbacks {
  onBeatChange: (index: number) => void
  onStoryComplete: () => void
}

export function buildDesktopStoryTimeline(
  container: HTMLElement,
  beatElements: HTMLElement[],
  callbacks: StoryTimelineCallbacks
) {
  let completedFired = false
  const totalBeats = beatElements.length

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 0.35,
      // Section 5 Scene 2: total length <= 300vh (150% = 150vh scroll distance so total desktop scroll <= 6 screens)
      start: 'top top',
      end: '+=150%',
      onUpdate: (self) => {
        const idx = Math.min(
          totalBeats - 1,
          Math.max(0, Math.floor(self.progress * totalBeats))
        )
        callbacks.onBeatChange(idx)
        if (idx === totalBeats - 1 && !completedFired) {
          completedFired = true
          callbacks.onStoryComplete()
        }
      },
    },
  })

  beatElements.forEach((_, idx) => {
    tl.addLabel(`beat-${idx + 1}`, idx / totalBeats)
  })

  return tl
}
