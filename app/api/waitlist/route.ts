import { NextResponse } from 'next/server'
import fs from 'node:fs/promises'
import path from 'node:path'
import { Resend } from 'resend'
import { validateWaitlistSubmission, type WaitlistInput } from '@/lib/waitlist-schema'
import { brandConfig, buildWhatsAppUrl } from '@/config/brand'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as WaitlistInput
    const validation = validateWaitlistSubmission(body)

    if (!validation.ok) {
      return NextResponse.json(
        { ok: false, field: validation.field, errorCode: validation.errorCode },
        { status: 400 }
      )
    }

    if (validation.isSpam) {
      return NextResponse.json({ ok: true, spamFiltered: true })
    }

    const record = {
      id: `wl_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      ...validation.data,
      submittedAtISO: new Date().toISOString(),
    }

    // Vercel functions have no durable local disk. Only acknowledge a delivered record.
    let stored = false
    if (!process.env.VERCEL) {
      try {
        const dataDir = path.join(process.cwd(), 'data')
        await fs.mkdir(dataDir, { recursive: true })
        await fs.appendFile(path.join(dataDir, 'waitlist.jsonl'), JSON.stringify(record) + '\n', 'utf8')
        stored = true
      } catch {
        // Webhook or email notification can still deliver the record.
      }
    }

    const webhookUrl = process.env.WAITLIST_WEBHOOK_URL?.trim()
    if (webhookUrl) {
      try {
        const delivered = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(record),
          signal: AbortSignal.timeout(8000),
        })
        stored = stored || delivered.ok
      } catch {
        // Preserve a successful local or email submission if the optional webhook is offline.
      }
    }

    // Optional Resend email delivery (ideal for Vercel deployments without a database)
    const resendApiKey = process.env.RESEND_API_KEY?.trim()
    if (resendApiKey) {
      try {
        const resend = new Resend(resendApiKey)
        const toEmail =
          process.env.WAITLIST_NOTIFY_EMAIL?.trim() || brandConfig.contact.supportEmail
        const fromEmail =
          process.env.RESEND_FROM_EMAIL?.trim() || 'AKURA POS Waitlist <onboarding@resend.dev>'
        const sendResult = await resend.emails.send({
          from: fromEmail,
          to: [toEmail],
          subject: `[Waitlist AKURA POS] ${record.name} (${record.planInterest})`,
          text: [
            `Pendaftaran daftar tunggu baru di ${brandConfig.domain}:`,
            `ID: ${record.id}`,
            `Waktu: ${record.submittedAtISO}`,
            `Nama: ${record.name}`,
            `WhatsApp: ${record.whatsapp} (${record.normalizedWhatsapp})`,
            `Jenis Usaha: ${record.businessType}`,
            `Paket Diminati: ${record.planInterest}`,
            `Perangkat / Catatan: ${record.notes || '-'}`,
          ].join('\n'),
        })
        if (!sendResult.error) {
          stored = true
        }
      } catch {
        // Do not overwrite an already-stored local/webhook submission
      }
    }

    if (!stored) {
      return NextResponse.json(
        { ok: false, field: 'general', errorCode: 'waitlist.errUnavailable' },
        { status: 503 }
      )
    }

    const waMessage = [
      `Halo tim ${brandConfig.productName}, saya sudah mengisi daftar tunggu di website:`,
      `- Nama: ${record.name}`,
      `- WhatsApp: ${record.whatsapp}`,
      `- Jenis Usaha: ${record.businessType}`,
      `- Paket Diminati: ${record.planInterest}`,
      record.notes ? `- Perangkat Kasir: ${record.notes}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    return NextResponse.json({
      ok: true,
      id: record.id,
      whatsappFollowupUrl: buildWhatsAppUrl(waMessage),
    })
  } catch {
    return NextResponse.json(
      { ok: false, field: 'general', errorCode: 'waitlist.errGeneric' },
      { status: 500 }
    )
  }
}
