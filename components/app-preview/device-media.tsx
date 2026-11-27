'use client'

import { useEffect, useRef, type ReactNode } from 'react'

interface DeviceMediaProps {
  videoSrc?: string
  posterSrc?: string
  imageSrc?: string
  alt?: string
  width?: number
  height?: number
  priority?: boolean
  className?: string
  children?: ReactNode
}

export function DeviceMedia({
  videoSrc,
  posterSrc,
  imageSrc,
  alt = '',
  width = 360,
  height = 720,
  priority = false,
  className = '',
  children,
}: DeviceMediaProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = (reduce: boolean) => {
      if (reduce) {
        video.removeAttribute('autoplay')
        video.pause()
      } else {
        video.play().catch(() => {})
      }
    }

    syncMotion(mq.matches)
    const handler = (e: MediaQueryListEvent) => syncMotion(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [videoSrc])

  if (videoSrc) {
    return (
      <video
        ref={videoRef}
        width={width}
        height={height}
        poster={posterSrc}
        preload={priority ? 'metadata' : 'none'}
        {...(!priority ? ({ loading: 'lazy' } as Record<string, string>) : {})}
        autoPlay
        loop
        muted
        playsInline
        className={`block h-auto w-full object-cover ${className}`}
      >
        <source src={videoSrc} type={videoSrc.endsWith('.mp4') ? 'video/mp4' : 'video/webm'} />
      </video>
    )
  }

  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        className={`block h-auto w-full object-cover ${className}`}
      />
    )
  }

  return <div className={className}>{children}</div>
}
