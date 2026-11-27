'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Download, Wifi, WifiOff } from 'lucide-react'
import { SplitHeadline } from '@/motion/split-headline'
import { DeviceMedia } from '@/components/app-preview/device-media'
import { useLanguage } from '@/lib/language-context'
import { brandConfig } from '@/config/brand'
import { track } from '@/lib/analytics'

export function HeroScene() {
  const { t } = useLanguage()
  const [wifiOn, setWifiOn] = useState(false)
  const sectionRef = useRef<HTMLElement | null>(null)
  const phoneRef = useRef<HTMLDivElement | null>(null)
  const receiptRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mq.matches) return

    let reverted = false
    let initialized = false
    let cleanupFn: (() => void) | undefined

    const initParallax = () => {
      if (reverted || initialized || !sectionRef.current) return
      initialized = true

      Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(
        ([{ default: gsap }, { ScrollTrigger }]) => {
          if (reverted || !sectionRef.current) return
          gsap.registerPlugin(ScrollTrigger)

          const ctx = gsap.context(() => {
            if (phoneRef.current && sectionRef.current) {
              gsap.to(phoneRef.current, {
                yPercent: -5,
                ease: 'none',
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top top',
                  end: 'bottom top',
                  scrub: true,
                },
              })
            }
            if (receiptRef.current && sectionRef.current) {
              gsap.fromTo(
                receiptRef.current,
                { y: -8 },
                {
                  y: 18,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true,
                  },
                }
              )
            }
          }, sectionRef)

          cleanupFn = () => ctx.revert()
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
      idleId = idleWin.requestIdleCallback(initParallax, { timeout: 2000 })
    } else {
      timerId = window.setTimeout(initParallax, 1000)
    }

    return () => {
      reverted = true
      if (idleId !== undefined && typeof idleWin.cancelIdleCallback === 'function') {
        idleWin.cancelIdleCallback(idleId)
      }
      if (timerId !== undefined) window.clearTimeout(timerId)
      cleanupFn?.()
    }
  }, [])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="border-b-2 border-border-strong py-10 sm:py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <SplitHeadline
              as="h1"
              text={t('hero.title')}
              className="font-display text-balance text-[clamp(2.35rem,6vw,4.4rem)] font-extrabold leading-[1.03] tracking-[-0.025em] text-foreground"
            />

            <p className="mt-5 max-w-xl text-pretty text-lg font-medium leading-snug text-muted-foreground sm:text-xl">
              {t('hero.subtitle')}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/#download"
                onClick={() => track('cta_click', { location: 'hero_primary_download' })}
                className="btn-primary-stamp inline-flex min-h-12 items-center justify-center gap-2.5 px-6 py-3 text-base font-extrabold"
              >
                <Download className="size-5" aria-hidden="true" />
                <span>{t('hero.primaryCta')}</span>
              </Link>

              <Link
                href="/#harga"
                onClick={() => track('cta_click', { location: 'hero_secondary_pricing' })}
                className="inline-flex min-h-12 items-center justify-center border-2 border-border-strong bg-card px-6 py-3 text-base font-bold text-foreground transition-colors hover:bg-secondary"
              >
                {t('hero.secondaryCta')}
              </Link>
            </div>

            <p className="mt-5 font-tabular text-xs font-bold tracking-wide text-muted-foreground">
              {t('hero.microLine')}
            </p>
          </div>

          {/* Right Column: Single-Interaction POS Phone + Emerging Receipt (5 cols) */}
          <div className="min-w-0 lg:col-span-5">
            <div ref={phoneRef} className="mx-auto max-w-sm">
              <DeviceMedia priority width={360} height={460}>
                <div className="receipt-surface overflow-hidden border-2 border-border-strong bg-card">
                  <div className="flex items-center justify-between gap-2 border-b-2 border-border-strong bg-secondary px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <Image
                        src={brandConfig.logo.src}
                        alt=""
                        width={22}
                        height={22}
                        fetchPriority="high"
                        className="size-5 object-contain"
                      />
                      <span className="font-display text-xs font-extrabold text-foreground">
                        Warkop #01
                      </span>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={wifiOn}
                      aria-label={t('hero.wifiSwitchLabel')}
                      onClick={() => {
                        const next = !wifiOn
                        setWifiOn(next)
                        track('wifi_toggle', { wifiOn: next })
                      }}
                      className={`inline-flex min-h-11 items-center gap-2 border-2 border-border-strong px-3 py-1.5 font-tabular text-xs font-extrabold transition-colors ${
                        wifiOn
                          ? 'bg-card text-foreground'
                          : 'bg-accent text-accent-foreground'
                      }`}
                    >
                      {wifiOn ? (
                        <Wifi className="size-3.5 text-success" aria-hidden="true" />
                      ) : (
                        <WifiOff className="size-3.5 text-primary" aria-hidden="true" />
                      )}
                      <span>{wifiOn ? t('hero.wifiStateOn') : t('hero.wifiStateOff')}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-block size-2.5 border border-border-strong ${
                          wifiOn ? 'bg-success' : 'bg-primary'
                        }`}
                      />
                    </button>
                  </div>

                  <div className="p-4">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src="/menu/kopi-susu.jpg"
                            alt="Kopi Susu"
                            width={36}
                            height={36}
                            fetchPriority="high"
                            className="size-9 border border-border-strong object-cover"
                          />
                          <div>
                            <p className="text-sm font-bold text-foreground">2x Kopi Susu</p>
                            <p className="font-tabular text-xs text-muted-foreground">Rp18.000</p>
                          </div>
                        </div>
                        <span className="font-tabular text-sm font-extrabold text-foreground">
                          Rp36.000
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-b border-border pb-2">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src="/menu/lemon-tea.jpg"
                            alt="Es Lemon Tea"
                            width={36}
                            height={36}
                            className="size-9 border border-border-strong object-cover"
                          />
                          <div>
                            <p className="text-sm font-bold text-foreground">1x Lemon Tea</p>
                            <p className="font-tabular text-xs text-muted-foreground">Rp12.000</p>
                          </div>
                        </div>
                        <span className="font-tabular text-sm font-extrabold text-foreground">
                          Rp12.000
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-baseline justify-between">
                      <span className="text-xs font-bold uppercase text-muted-foreground">
                        Total
                      </span>
                      <span className="stabilo-highlight font-tabular text-xl font-extrabold">
                        Rp48.000
                      </span>
                    </div>
                  </div>
                </div>
              </DeviceMedia>

              <div
                ref={receiptRef}
                className="receipt-zigzag-bottom mx-4 -mt-1 border-x-2 border-t border-dashed border-border-strong bg-card px-4 pt-3 pb-5 shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tabular text-[11px] font-bold text-muted-foreground">
                    #STRUK-018
                  </span>
                  <span className="ink-stamp text-[11px] text-primary">
                    {t('hero.receiptStamp')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
