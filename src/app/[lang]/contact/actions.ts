'use server'

import { Resend } from 'resend'
import { contactEmail } from '@/content/music'

export type ContactResult = { ok: true } | { ok: false }

export async function sendContactMessage(_prev: ContactResult | null, formData: FormData): Promise<ContactResult> {
  const location = String(formData.get('location') ?? '').trim()
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const preferredTime = String(formData.get('preferredTime') ?? '').trim()
  const message = String(formData.get('message') ?? '').trim()

  if (!name || !email || !message) return { ok: false }

  const resend = new Resend(process.env.RESEND_API_KEY)

  const { error } = await resend.emails.send({
    from: 'Lesson inquiries <onboarding@resend.dev>',
    to: contactEmail,
    replyTo: email,
    subject: `New lesson inquiry from ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Lesson location: ${location}`,
      `Preferred day & time: ${preferredTime}`,
      '',
      message,
    ].join('\n'),
  })

  if (error) return { ok: false }
  return { ok: true }
}
