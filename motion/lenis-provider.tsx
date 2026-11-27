'use client'

import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react'
import { MotionConfig } from 'motion/react'
import { useLanguage } from '@/lib/language-context'

interface LenisInstance {
  raf: (time: number) => void
  on: (event: 'scroll', cb: () => void) => void
  scrollTo: (target: string | HTMLElement | number, options?: { offset?: number }) => void
  destroy: () => void
}

interface LenisContextValue {
  scrollTo: (target: string | HTMLElement | number) => void
}

const LenisContext = createContext<LenisContextValue>({
  scrollTo: () => {},
})

export function useLenisScroll() {
  return useContext(LenisContext)
}

export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<LenisInstance | null>(null)
  const refreshTriggerRef = useRef<(() => void) | null>(null)
  const { language } = useLanguage()

  useEffect(() => {
    document.documentElement.classList.add('js')

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reducedMotionQuery.matches) {
      return
    }

    let cancelled = false
    let initialized = false
    let cleanupFn: (() => void) | undefined

    const initLenis = () => {
      if (cancelled || initialized) return
      initialized = true
      removeInteractionListeners()

      Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]).then(([{ default: Lenis }, { default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        refreshTriggerRef.current = () => ScrollTrigger.refresh()

        const lenis = new Lenis({
          autoRaf: false,
          duration: 1.05,
          smoothWheel: true,
          syncTouch: false,
        })
        lenisRef.current = lenis

        lenis.on('scroll', ScrollTrigger.update)

        const tickerCallback = (timeSeconds: number) => {
          lenis.raf(timeSeconds * 1000)
        }

        gsap.ticker.add(tickerCallback)
        gsap.ticker.lagSmoothing(0)

        if (typeof document.fonts?.ready !== 'undefined') {
          document.fonts.ready.then(() => {
            if (!cancelled) ScrollTrigger.refresh()
          })
        }

        const handleAnchorClick = (event: MouseEvent) => {
          const target = event.target as HTMLElement | null
          const anchor = target?.closest('a[href]') as HTMLAnchorElement | null
          if (!anchor) return

          const rawHref = anchor.getAttribute('href')
          if (!rawHref) return

          let hash = ''
          if (rawHref.startsWith('#')) {
            hash = rawHref
          } else if (rawHref.startsWith('/#') && window.location.pathname === '/') {
            hash = rawHref.slice(1)
          }

          if (hash && hash.length > 1) {
            const dest = document.querySelector<HTMLElement>(hash)
            if (dest) {
              event.preventDefault()
              lenis.scrollTo(dest, { offset: -64 })
              window.history.pushState(null, '', hash)
            }
          }
        }

        document.addEventListener('click', handleAnchorClick)

        cleanupFn = () => {
          document.removeEventListener('click', handleAnchorClick)
          gsap.ticker.remove(tickerCallback)
          lenis.destroy()
          lenisRef.current = null
        }
      })
    }

    const interactionEvents: Array<keyof WindowEventMap> = ['wheel', 'touchstart', 'keydown']
    const removeInteractionListeners = () => {
      for (const evt of interactionEvents) {
        window.removeEventListener(evt, initLenis)
      }
    }
    for (const evt of interactionEvents) {
      window.addEventListener(evt, initLenis, { passive: true, once: true })
    }

    const idleWindow = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }

    let idleId: number | undefined
    let timerId: number | undefined

    if (typeof idleWindow.requestIdleCallback === 'function') {
      idleId = idleWindow.requestIdleCallback(initLenis, { timeout: 2200 })
    } else {
      timerId = window.setTimeout(initLenis, 1400)
    }

    return () => {
      cancelled = true
      removeInteractionListeners()
      if (idleId !== undefined && typeof idleWindow.cancelIdleCallback === 'function') {
        idleWindow.cancelIdleCallback(idleId)
      }
      if (timerId !== undefined) {
        window.clearTimeout(timerId)
      }
      cleanupFn?.()
    }
  }, [])

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      refreshTriggerRef.current?.()
    })
    return () => window.cancelAnimationFrame(id)
  }, [language])

  const scrollTo = (target: string | HTMLElement | number) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 })
      return
    }
    if (typeof target === 'string') {
      const el = document.querySelector<HTMLElement>(target)
      el?.scrollIntoView({ behavior: 'auto' })
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'auto' })
    } else {
      target.scrollIntoView({ behavior: 'auto' })
    }
  }

  return (
    <LenisContext.Provider value={{ scrollTo }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LenisContext.Provider>
  )
}
