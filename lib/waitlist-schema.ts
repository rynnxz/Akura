export interface WaitlistInput {
  name?: string
  whatsapp?: string
  businessType?: string
  planInterest?: string
  notes?: string
  companyWebsiteHoneypot?: string
}

export interface ValidatedWaitlistData {
  name: string
  whatsapp: string
  normalizedWhatsapp: string
  businessType: string
  planInterest: string
  notes: string
}

export type WaitlistValidationResult =
  | { ok: true; isSpam: boolean; data: ValidatedWaitlistData }
  | { ok: false; field: 'name' | 'whatsapp' | 'general'; errorCode: string }

export function validateWaitlistSubmission(
  input: WaitlistInput
): WaitlistValidationResult {
  const honeypot = (input.companyWebsiteHoneypot ?? '').trim()
  const cleanName = (input.name ?? '').trim()
  const rawWhatsapp = (input.whatsapp ?? '').trim()
  const normalizedWhatsapp = rawWhatsapp.replace(/[^\d]/g, '')
  const businessType = (input.businessType ?? 'warkop').trim() || 'warkop'
  const planInterest = (input.planInterest ?? 'pro_yearly').trim() || 'pro_yearly'
  const notes = (input.notes ?? '').trim().slice(0, 300)

  if (honeypot.length > 0) {
    return {
      ok: true,
      isSpam: true,
      data: {
        name: cleanName,
        whatsapp: rawWhatsapp,
        normalizedWhatsapp,
        businessType,
        planInterest,
        notes,
      },
    }
  }

  if (cleanName.length < 2) {
    return { ok: false, field: 'name', errorCode: 'waitlist.errNameRequired' }
  }

  if (normalizedWhatsapp.length < 8 || normalizedWhatsapp.length > 15) {
    return {
      ok: false,
      field: 'whatsapp',
      errorCode: 'waitlist.errWhatsappInvalid',
    }
  }

  return {
    ok: true,
    isSpam: false,
    data: {
      name: cleanName.slice(0, 100),
      whatsapp: rawWhatsapp.slice(0, 30),
      normalizedWhatsapp,
      businessType,
      planInterest,
      notes,
    },
  }
}
