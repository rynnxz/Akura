import test from 'node:test'
import assert from 'node:assert/strict'
import { validateWaitlistSubmission } from '../lib/waitlist-schema.ts'

test('validateWaitlistSubmission accepts valid UMKM merchant input and normalizes phone', () => {
  const res = validateWaitlistSubmission({
    name: 'Bang Hendra',
    whatsapp: '0812-3456-7890',
    businessType: 'warkop',
    planInterest: 'pro_yearly',
    notes: 'HP Android Samsung',
    companyWebsiteHoneypot: '',
  })

  assert.equal(res.ok, true)
  if (res.ok) {
    assert.equal(res.isSpam, false)
    assert.equal(res.data.normalizedWhatsapp, '081234567890')
  }
})

test('validateWaitlistSubmission flags honeypot bot fills as spam without throwing', () => {
  const res = validateWaitlistSubmission({
    name: 'Spam Bot',
    whatsapp: '081234567890',
    businessType: 'warkop',
    planInterest: 'pro_trial',
    companyWebsiteHoneypot: 'https://spambot.example',
  })

  assert.equal(res.ok, true)
  if (res.ok) {
    assert.equal(res.isSpam, true)
  }
})

test('validateWaitlistSubmission rejects empty name or invalid whatsapp digits', () => {
  const badName = validateWaitlistSubmission({
    name: 'A',
    whatsapp: '081234567890',
    businessType: 'warkop',
    planInterest: 'pro_trial',
  })
  assert.equal(badName.ok, false)

  const badPhone = validateWaitlistSubmission({
    name: 'Kak Nisa',
    whatsapp: '123',
    businessType: 'coffee',
    planInterest: 'pro_yearly',
  })
  assert.equal(badPhone.ok, false)
})
