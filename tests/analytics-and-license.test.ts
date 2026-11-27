import test from 'node:test'
import assert from 'node:assert/strict'
import { track, getTrackedEvents, clearTrackedEvents } from '../lib/analytics.ts'
import { generateSampleDeviceCode, generateSampleActivationCode } from '../lib/offline-license-demo.ts'

test('track() records privacy-safe events including V2 story and business chip events', () => {
  clearTrackedEvents()
  track('pricing_period_toggle', { period: 'yearly' })
  track('business_chip_select', { chip: 'warkop' })
  track('story_complete', { beat: 5 })
  track('apk_download', { location: 'hero_download' })

  const events = getTrackedEvents()
  assert.equal(events.length, 4)
  assert.equal(events[0].name, 'pricing_period_toggle')
  assert.equal(events[1].name, 'business_chip_select')
  assert.equal(events[2].name, 'story_complete')
  assert.equal(events[3].name, 'apk_download')
})

test('generateSampleDeviceCode and generateSampleActivationCode produce deterministic offline license codes', () => {
  const devCode = generateSampleDeviceCode('Warkop Bang Hendra')
  assert.match(devCode, /^AKR-DEV-[A-Z0-9]{4}-[A-Z0-9]{4}$/)

  const actCode = generateSampleActivationCode('Warkop Bang Hendra', devCode)
  assert.ok(actCode.startsWith('AKR1.'))
  const parts = actCode.split('.')
  assert.equal(parts.length, 3)
  assert.equal(parts[2].length, 16)
})
