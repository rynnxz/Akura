export type AnalyticsEventName =
  | 'cta_click'
  | 'pricing_period_toggle'
  | 'plan_select'
  | 'waitlist_submit'
  | 'apk_download'
  | 'whatsapp_click'
  | 'demo_interaction'
  | 'business_chip_select'
  | 'story_complete'
  | 'wifi_toggle'

export interface TrackedEvent {
  name: AnalyticsEventName
  props?: Record<string, string | number | boolean>
  timestampISO: string
}

const eventBuffer: TrackedEvent[] = []

export function isAnalyticsEnabled(): boolean {
  if (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_DISABLE_ANALYTICS === 'true') {
    return false
  }
  return true
}

export function track(
  name: AnalyticsEventName,
  props?: Record<string, string | number | boolean>
): void {
  if (!isAnalyticsEnabled()) return

  const entry: TrackedEvent = {
    name,
    props,
    timestampISO: new Date().toISOString(),
  }

  eventBuffer.push(entry)
  if (eventBuffer.length > 100) {
    eventBuffer.shift()
  }

  if (typeof window !== 'undefined') {
    const win = window as unknown as {
      va?: (action: string, payload: unknown) => void
    }
    if (typeof win.va === 'function') {
      win.va('event', { name, data: props })
    }
  }
}

export function getTrackedEvents(): TrackedEvent[] {
  return [...eventBuffer]
}

export function clearTrackedEvents(): void {
  eventBuffer.length = 0
}
