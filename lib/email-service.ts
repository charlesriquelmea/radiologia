import { Resend } from 'resend'

const RESEND_API_KEY = process.env.RESEND_API_KEY
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@academiaimagenmedica.com'
const FROM_EMAIL = 'Academia de Radiología <cursos@academiaimagenmedica.com>'
const LMS_URL = process.env.FRAPPE_API_URL?.replace('/api', '') || 'https://lms.academiaimagenmedica.com'

const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null

if (!resend) {
  console.warn('[Email] Resend API key not configured - emails will not be sent')
}

export async function sendCourseAccessEmail(data: {
  to: string
  courseName: string
  courseTitle: string
  temporaryPassword?: string
  isNewUser: boolean
}): Promise<boolean> {
  if (!resend) {
    console.warn('[Email] Resend not configured, skipping email')
    return false
  }

  try {
    const { to, courseName, courseTitle, temporaryPassword, isNewUser } = data

    const subject = `Acceso a tu curso: ${courseTitle}`
    
    let html = `
      <h2>¡Bienvenido a Academia de Radiología!</h2>
      <p>Tu pago ha sido confirmado y ahora tienes acceso al curso:</p>
      <h3>${courseTitle}</h3>
      
      <p><strong>Accede a tu curso aquí:</strong></p>
      <p><a href="${LMS_URL}/courses/${courseName}" style="background: #00D4FF; color: #0A1628; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">Ir al Curso</a></p>
    `

    if (isNewUser && temporaryPassword) {
      html += `
        <hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e7eb;">
        <h3>Tus credenciales de acceso</h3>
        <p><strong>Email:</strong> ${to}</p>
        <p><strong>Contraseña temporal:</strong> <code style="background: #f3f4f6; padding: 4px 8px; border-radius: 4px;">${temporaryPassword}</code></p>
        
        <p><em>Por favor, cambia tu contraseña después de iniciar sesión por primera vez.</em></p>
        
        <p><a href="${LMS_URL}/login">Iniciar Sesión</a></p>
      `
    } else {
      html += `
        <p>Usa tus credenciales existentes para acceder al curso.</p>
        <p><a href="${LMS_URL}/login">Iniciar Sesión</a></p>
      `
    }

    html += `
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px;">
        ¿Necesitas ayuda? Contáctanos en <a href="mailto:cursos@academiaimagenmedica.com">cursos@academiaimagenmedica.com</a>
      </p>
    `

    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    })

    console.log('[Email] Course access email sent to:', to)
    return true
  } catch (error) {
    console.error('[Email] Error sending course access email:', error)
    return false
  }
}

export async function sendAdminNotification(data: {
  subject: string
  message: string
  orderId?: string
  customerEmail?: string
}): Promise<boolean> {
  if (!resend) {
    console.warn('[Email] Resend not configured, skipping admin notification')
    return false
  }

  try {
    const { subject, message, orderId, customerEmail } = data

    let html = `
      <h2>${subject}</h2>
      <p>${message}</p>
    `

    if (orderId) {
      html += `<p><strong>Order ID:</strong> ${orderId}</p>`
    }

    if (customerEmail) {
      html += `<p><strong>Customer:</strong> ${customerEmail}</p>`
    }

    html += `
      <p style="margin-top: 24px; color: #6b7280; font-size: 14px;">
        Timestamp: ${new Date().toISOString()}
      </p>
    `

    await resend.emails.send({
      from: FROM_EMAIL,
      to: ADMIN_EMAIL,
      subject: `[Academia] ${subject}`,
      html,
    })

    console.log('[Email] Admin notification sent:', subject)
    return true
  } catch (error) {
    console.error('[Email] Error sending admin notification:', error)
    return false
  }
}

export async function sendPaymentConfirmation(data: {
  to: string
  courseName: string
  courseTitle: string
  amount: number
  currency: string
  paymentId: string
}): Promise<boolean> {
  if (!resend) {
    console.warn('[Email] Resend not configured, skipping payment confirmation')
    return false
  }

  try {
    const { to, courseTitle, amount, currency, paymentId } = data

    const subject = `Confirmación de Pago - ${courseTitle}`
    
    const html = `
      <h2>Pago Confirmado</h2>
      <p>Hemos recibido tu pago por el curso:</p>
      <h3>${courseTitle}</h3>
      
      <p><strong>Monto:</strong> ${amount.toLocaleString('es-MX', { style: 'currency', currency })}</p>
      <p><strong>ID de Pago:</strong> ${paymentId}</p>
      
      <p>Tu acceso al curso será activado en los próximos minutos.</p>
      
      <hr style="margin: 24px 0; border: none; border-top: 1px solid #e5e7eb;">
      <p style="color: #6b7280; font-size: 14px;">
        ¿Preguntas? Contáctanos en <a href="mailto:cursos@academiaimagenmedica.com">cursos@academiaimagenmedica.com</a>
      </p>
    `

    await resend.emails.send({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    })

    console.log('[Email] Payment confirmation sent to:', to)
    return true
  } catch (error) {
    console.error('[Email] Error sending payment confirmation:', error)
    return false
  }
}
