import { defineEventHandler, readBody, createError } from 'h3'

interface ContactBody {
  name: string
  phone: string
  email?: string
  subject?: string
  message: string
}

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactBody>(event)

  // Basic validation
  if (!body.name?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Ad soyad zorunludur.' })
  }
  if (!body.phone?.trim()) {
    throw createError({ statusCode: 400, statusMessage: 'Telefon numarası zorunludur.' })
  }
  if (!body.message?.trim() || body.message.length < 10) {
    throw createError({ statusCode: 400, statusMessage: 'Mesaj en az 10 karakter olmalıdır.' })
  }

  // Log the contact request (in production, send email or save to DB)
  console.log('[Contact Form Submission]', {
    name: body.name,
    phone: body.phone,
    email: body.email || 'belirtilmedi',
    subject: body.subject || 'belirtilmedi',
    message: body.message.substring(0, 100),
    timestamp: new Date().toISOString(),
  })

  // In production, integrate with:
  // - Nodemailer / SendGrid / Resend for email
  // - Supabase / PostgreSQL for database storage
  // - Slack webhooks for instant notifications

  /*
  Example with Resend:
  const { Resend } = await import('resend')
  const resend = new Resend(process.env.RESEND_API_KEY)
  await resend.emails.send({
    from: 'noreply@kurklugayrimenkul.com',
    to: ['info@kurklugayrimenkul.com'],
    subject: `Yeni İletişim Formu: ${body.name}`,
    html: `
      <h2>Yeni İletişim Formu</h2>
      <p><strong>Ad Soyad:</strong> ${body.name}</p>
      <p><strong>Telefon:</strong> ${body.phone}</p>
      <p><strong>E-posta:</strong> ${body.email || '-'}</p>
      <p><strong>Konu:</strong> ${body.subject || '-'}</p>
      <p><strong>Mesaj:</strong> ${body.message}</p>
    `,
  })
  */

  return {
    success: true,
    message: 'Mesajınız başarıyla alındı.',
  }
})
