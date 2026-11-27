'use client'

import { useEffect, useRef } from 'react'

interface SplitHeadlineProps {
  text: string
  as?: 'h1' | 'h2'
  className?: string
}

export function SplitHeadline({ text, as: Tag = 'h1', className }: SplitHeadlineProps) {
  const headingRef = useRef<HTMLHeadingElement | null>(null)

  useEffect(() => {
    const el = headingRef.current
    if (!el) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return

    let reverted = false
    let cleanupFn: (() => void) | undefined

    const runSplit = () => {
      if (reverted || !headingRef.current) return
      Promise.all([import('gsap'), import('gsap/SplitText')]).then(
        ([{ default: gsap }, { SplitText }]) => {
          if (reverted || !headingRef.current) return
          gsap.registerPlugin(SplitText)

          const split = SplitText.create(headingRef.current, {
            type: 'lines',
            mask: 'lines',
            autoSplit: true,
            aria: 'auto',
            onSplit(self) {
              return gsap.from(self.lines, {
                yPercent: 105,
                duration: 0.65,
                ease: 'power3.out',
                stagger: 0.08,
              })
            },
          })

          cleanupFn = () => split.revert()
        }
      )
    }

    const idleWin = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number
      cancelIdleCallback?: (id: number) => void
    }
    let idleId: number | undefined
    let timerId: number | undefined
    if (typeof idleWin.requestIdleCallback === 'function') {
      idleId = idleWin.requestIdleCallback(runSplit, { timeout: 1200 })
    } else {
      timerId = window.setTimeout(runSplit, 300)
    }

    return () => {
      reverted = true
      if (idleId !== undefined && typeof idleWin.cancelIdleCallback === 'function') {
        idleWin.cancelIdleCallback(idleId)
      }
      if (timerId !== undefined) window.clearTimeout(timerId)
      cleanupFn?.()
    }
  }, [text])

  return (
    <Tag ref={headingRef} className={className}>
      {text}
    </Tag>
  )
}
