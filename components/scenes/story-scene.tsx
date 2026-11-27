'use client'

import { useEffect, useRef, useState } from 'react'
import { StoryPhoneScreen } from '@/components/app-preview/story-phone-screen'
import { storyBeats } from '@/content/features'
import { useLanguage } from '@/lib/language-context'
import { track } from '@/lib/analytics'

export function StoryScene() {
  const { t, pick } = useLanguage()
  const [activeBeat, setActiveBeat] = useState(0)
  const sceneRef = useRef<HTMLElement | null>(null)
  const pinWrapRef = useRef<HTMLDivElement | null>(null)
  const beatRefs = useRef<Array<HTMLElement | null>>([])
  const completedRef = useRef(false)

  const handleStoryComplete = () => {
    if (!completedRef.current) {
      completedRef.current = true
      track('story_complete', { beat: 5 })
    }
  }

  useEffect(() => {
    const container = pinWrapRef.current
    const section = sceneRef.current
    const beats = beatRefs.current.filter((b): b is HTMLElement => b !== null)
    if (!container || !section || beats.length === 0) return

    let reverted = false
    let initialized = false
    let cleanupFn: (() => void) | undefined

    const initStory = () => {
      if (reverted || initialized) return
      initialized = true

      Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('@/motion/story-timeline'),
      ]).then(([{ default: gsap }, { ScrollTrigger }, { buildDesktopStoryTimeline }]) => {
        if (reverted) return
        gsap.registerPlugin(ScrollTrigger)

        const mm = gsap.matchMedia()

        // 1. Desktop (>= 900px, motion allowed): ScrollTrigger pin + scrub (150vh <= 300vh)
        mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
          const tl = buildDesktopStoryTimeline(container, beats, {
            onBeatChange: (idx) => setActiveBeat(idx),
            onStoryComplete: handleStoryComplete,
          })

          return () => {
            tl.scrollTrigger?.kill()
            tl.kill()
          }
        })

        // 2. Mobile (< 900px, motion allowed): NO pin! Phone is CSS sticky, beats trigger state on scroll
        mm.add('(max-width: 899px) and (prefers-reduced-motion: no-preference)', () => {
          const triggers = beats.map((beatEl, idx) =>
            ScrollTrigger.create({
              trigger: beatEl,
              start: 'top 62%',
              end: 'bottom 38%',
              onEnter: () => {
                setActiveBeat(idx)
                if (idx === beats.length - 1) handleStoryComplete()
              },
              onEnterBack: () => setActiveBeat(idx),
            })
          )

          return () => {
            triggers.forEach((tr) => tr.kill())
          }
        })

        cleanupFn = () => mm.revert()
      })
    }

    let observer: IntersectionObserver | undefined
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect()
            initStory()
          }
        },
        { rootMargin: '320px 0px' }
      )
      observer.observe(section)
    } else {
      initStory()
    }

    return () => {
      reverted = true
      observer?.disconnect()
      cleanupFn?.()
    }
  }, [])

  return (
    <section
      id="cerita"
      ref={sceneRef}
      aria-label={t('story.beatLabel')}
      className="night-warkop relative border-b-2 border-border-strong bg-background text-foreground"
    >
      {/* Section 6.6: Keyboard skip link so pin never traps keyboard users */}
      <a
        href="#usaha"
        className="sr-only focus:not-sr-only focus:fixed focus:top-20 focus:left-4 focus:z-50 focus:border-2 focus:border-[#1D1925] focus:bg-[#E9DDFF] focus:px-4 focus:py-2 focus:font-bold focus:text-[#1D1925]"
      >
        {t('story.skipLink')}
      </a>

      <div
        ref={pinWrapRef}
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:flex lg:min-h-[82vh] lg:items-center lg:py-14"
      >
        <div className="grid w-full items-start gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Center/Left Sticky Phone (5 cols on desktop, sticky top on mobile) */}
          <div className="sticky top-16 z-20 bg-background/95 py-2 backdrop-blur-xs lg:static lg:col-span-5 lg:bg-transparent lg:py-0">
            <StoryPhoneScreen activeBeatIndex={activeBeat} />
          </div>

          {/* 5 Story Beats (7 cols on desktop) */}
          <div className="space-y-6 lg:col-span-7 lg:space-y-4">
            {storyBeats.map((beat, idx) => {
              const isActive = activeBeat === idx
              return (
                <article
                  key={beat.id}
                  ref={(el) => {
                    beatRefs.current[idx] = el
                  }}
                  onClick={() => {
                    setActiveBeat(idx)
                    if (idx === storyBeats.length - 1) handleStoryComplete()
                  }}
                  className={`cursor-pointer border-l-4 pl-4 transition-opacity duration-200 ${
                    isActive
                      ? 'border-[#E9DDFF] opacity-100'
                      : 'border-[#494152] opacity-80 hover:opacity-95'
                  }`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-tabular text-sm font-extrabold text-[#E9DDFF]">
                      {beat.queueNumber}
                    </span>
                    <h2 className="font-display text-xl font-extrabold tracking-tight text-[#FAF8FF] sm:text-2xl">
                      {pick(beat.title)}
                    </h2>
                  </div>
                  <p className="mt-1 pl-7 text-sm font-medium text-[#CCC4D5] sm:text-base">
                    {pick(beat.support)}
                  </p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
