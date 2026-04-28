import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { mercadopagoClient } from '@/lib/mercadopago-client'
import type { CreateOrderRequest, CreateOrderResponse } from '@/lib/types-integration'
import { courses } from '@/lib/mock-data'

export async function POST(request: NextRequest) {
  try {
    const body: CreateOrderRequest = await request.json()
    const { courseSlug, customerEmail, customerName, customerPhone, metadata } = body

    // Validate required fields
    if (!courseSlug || !customerEmail) {
      return NextResponse.json(
        { error: 'courseSlug and customerEmail are required' },
        { status: 400 }
      )
    }

    // Find course
    const course = courses.find((c) => c.slug === courseSlug)
    if (!course) {
      return NextResponse.json(
        { error: 'Course not found' },
        { status: 404 }
      )
    }

    // Get client IP and user agent
    const ipAddress = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip')
    const userAgent = request.headers.get('user-agent')

    // Create order in database
    const order = await prisma.order.create({
      data: {
        customerEmail,
        customerName: customerName || customerEmail,
        customerPhone,
        courseSlug,
        courseTitle: course.title,
        coursePrice: course.price,
        currency: 'MXN',
        paymentStatus: 'PENDING',
        ipAddress: ipAddress || undefined,
        userAgent: userAgent || undefined,
        metadata: metadata || undefined,
      },
    })

    console.log('[Orders] Created order:', order.id)

    // Create MercadoPago preference
    const preference = await mercadopagoClient.createPreference({
      items: [
        {
          id: course.slug,
          title: course.title,
          description: course.description,
          picture_url: course.image,
          quantity: 1,
          currency_id: 'MXN',
          unit_price: course.price,
        },
      ],
      payer: {
        email: customerEmail,
        name: customerName,
        phone: customerPhone ? { number: customerPhone } : undefined,
      },
      external_reference: order.id,
      metadata: {
        orderId: order.id,
        courseSlug,
      },
    })

    if (!preference) {
      // Delete order if preference creation failed
      await prisma.order.delete({ where: { id: order.id } })
      
      return NextResponse.json(
        { error: 'Failed to create payment preference' },
        { status: 500 }
      )
    }

    // Update order with MercadoPago ID
    await prisma.order.update({
      where: { id: order.id },
      data: {
        mercadopagoOrderId: preference.id,
      },
    })

    const response: CreateOrderResponse = {
      orderId: order.id,
      checkoutUrl: preference.init_point,
      preferenceId: preference.id,
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('[Orders] Error creating order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const orderId = searchParams.get('orderId')
    const email = searchParams.get('email')

    if (!orderId && !email) {
      return NextResponse.json(
        { error: 'orderId or email parameter required' },
        { status: 400 }
      )
    }

    let order

    if (orderId) {
      order = await prisma.order.findUnique({
        where: { id: orderId },
      })
    } else if (email) {
      order = await prisma.order.findFirst({
        where: { customerEmail: email },
        orderBy: { createdAt: 'desc' },
      })
    }

    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(order)
  } catch (error) {
    console.error('[Orders] Error fetching order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
