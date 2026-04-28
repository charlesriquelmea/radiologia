import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { mercadopagoClient } from '@/lib/mercadopago-client'
import { enrollUserInCourse } from '@/lib/enrollment-service'
import { sendCourseAccessEmail, sendPaymentConfirmation, sendAdminNotification } from '@/lib/email-service'
import type { MercadoPagoWebhookNotification } from '@/lib/types-integration'

export async function POST(request: NextRequest) {
  try {
    const body: MercadoPagoWebhookNotification = await request.json()

    console.log('[Webhook] Received MercadoPago notification:', {
      type: body.type,
      action: body.action,
      dataId: body.data?.id,
    })

    // Only process payment notifications
    if (body.type !== 'payment') {
      return NextResponse.json({ received: true })
    }

    const paymentId = body.data.id

    // Check for duplicate webhook (idempotency)
    const existingEvent = await prisma.webhookEvent.findUnique({
      where: { eventId: `mp_${paymentId}` },
    })

    if (existingEvent) {
      console.log('[Webhook] Duplicate event, skipping:', paymentId)
      return NextResponse.json({ received: true })
    }

    // Create webhook event record
    const webhookEvent = await prisma.webhookEvent.create({
      data: {
        eventType: body.type,
        eventId: `mp_${paymentId}`,
        payload: body as any,
        signature: request.headers.get('x-signature') || undefined,
      },
    })

    // Fetch payment details from MercadoPago
    const payment = await mercadopagoClient.getPayment(paymentId)

    if (!payment) {
      await prisma.webhookEvent.update({
        where: { id: webhookEvent.id },
        data: {
          processed: true,
          processingError: 'Failed to fetch payment from MercadoPago',
        },
      })

      return NextResponse.json({ error: 'Failed to fetch payment' }, { status: 500 })
    }

    // Find order by external reference (orderId)
    const orderId = payment.external_reference

    if (!orderId) {
      await prisma.webhookEvent.update({
        where: { id: webhookEvent.id },
        data: {
          processed: true,
          processingError: 'No external_reference in payment',
        },
      })

      return NextResponse.json({ error: 'No order reference' }, { status: 400 })
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
    })

    if (!order) {
      await prisma.webhookEvent.update({
        where: { id: webhookEvent.id },
        data: {
          processed: true,
          processingError: `Order not found: ${orderId}`,
        },
      })

      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Link webhook to order
    await prisma.webhookEvent.update({
      where: { id: webhookEvent.id },
      data: { orderId: order.id },
    })

    // Map MercadoPago status to our status
    const statusMap: Record<string, string> = {
      'approved': 'APPROVED',
      'pending': 'PENDING',
      'in_process': 'IN_PROCESS',
      'rejected': 'REJECTED',
      'cancelled': 'CANCELLED',
      'refunded': 'REFUNDED',
    }

    const paymentStatus = statusMap[payment.status] || 'PENDING'

    // Update order with payment info
    await prisma.order.update({
      where: { id: order.id },
      data: {
        paymentStatus,
        mercadopagoPaymentId: String(payment.id),
        paymentMethod: payment.payment_method_id || undefined,
        paidAmount: payment.transaction_amount,
        currency: payment.currency_id,
      },
    })

    console.log('[Webhook] Updated order:', order.id, 'Status:', paymentStatus)

    // If payment approved, enroll user and send emails
    if (paymentStatus === 'APPROVED' && !order.frappeEnrolled) {
      // Send payment confirmation immediately
      await sendPaymentConfirmation({
        to: order.customerEmail,
        courseName: order.courseSlug,
        courseTitle: order.courseTitle,
        amount: payment.transaction_amount,
        currency: payment.currency_id,
        paymentId: String(payment.id),
      })

      // Enroll user in course
      const enrollmentResult = await enrollUserInCourse(
        order.id,
        order.courseSlug,
        order.customerEmail,
        order.customerName || order.customerEmail
      )

      if (enrollmentResult.success) {
        // Send course access email
        const emailSent = await sendCourseAccessEmail({
          to: order.customerEmail,
          courseName: order.courseSlug,
          courseTitle: order.courseTitle,
          temporaryPassword: enrollmentResult.temporaryPassword,
          isNewUser: !!enrollmentResult.temporaryPassword,
        })

        // Update credentials sent flag
        if (emailSent) {
          await prisma.order.update({
            where: { id: order.id },
            data: { credentialsSent: true },
          })
        }

        console.log('[Webhook] Successfully enrolled and emailed:', order.customerEmail)
      } else {
        // Send admin notification about enrollment failure
        await sendAdminNotification({
          subject: 'Enrollment Failed',
          message: `Failed to enroll user after successful payment. Error: ${enrollmentResult.error}`,
          orderId: order.id,
          customerEmail: order.customerEmail,
        })

        console.error('[Webhook] Enrollment failed for order:', order.id, enrollmentResult.error)
      }
    }

    // Mark webhook as processed
    await prisma.webhookEvent.update({
      where: { id: webhookEvent.id },
      data: { processed: true },
    })

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error('[Webhook] Error processing webhook:', error)

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({ status: 'Webhook endpoint active' })
}
