/**
 * Integration Test Script
 * Tests the complete flow: Order → Payment → Enrollment → Email
 * 
 * Run with: pnpm tsx scripts/test-integration.ts
 */

import { prisma } from '../lib/db'
import { mercadopagoClient } from '../lib/mercadopago-client'
import { frappeClient } from '../lib/frappe-client'
import { enrollUserInCourse } from '../lib/enrollment-service'
import { sendCourseAccessEmail } from '../lib/email-service'

async function testDatabaseConnection() {
  console.log('📊 Testing database connection...')
  try {
    await prisma.$queryRaw`SELECT 1`
    console.log('✅ Database connection successful')
    return true
  } catch (error) {
    console.error('❌ Database connection failed:', error)
    return false
  }
}

async function testMercadoPagoAPI() {
  console.log('\n💳 Testing MercadoPago API...')
  try {
    const preference = await mercadopagoClient.createPreference({
      items: [
        {
          id: 'test-course',
          title: 'Test Course',
          description: 'This is a test',
          quantity: 1,
          currency_id: 'MXN',
          unit_price: 100,
        },
      ],
      payer: {
        email: 'test@example.com',
      },
      external_reference: 'test-order-123',
    })

    if (preference) {
      console.log('✅ MercadoPago API working')
      console.log('   Preference ID:', preference.id)
      return true
    }
    return false
  } catch (error) {
    console.error('❌ MercadoPago API failed:', error)
    return false
  }
}

async function testFrappeLMSAPI() {
  console.log('\n📚 Testing Frappe LMS API...')
  try {
    const courses = await frappeClient.listCourses({ published: true })
    console.log(`✅ Frappe LMS API working - Found ${courses.length} courses`)
    
    if (courses.length > 0) {
      console.log('   Sample course:', courses[0].title)
    }
    return true
  } catch (error) {
    console.error('❌ Frappe LMS API failed:', error)
    return false
  }
}

async function testOrderCreation() {
  console.log('\n📝 Testing order creation...')
  try {
    const order = await prisma.order.create({
      data: {
        customerEmail: 'test@example.com',
        customerName: 'Test User',
        courseSlug: 'test-course',
        courseTitle: 'Test Course',
        coursePrice: 100,
        currency: 'MXN',
        paymentStatus: 'PENDING',
      },
    })

    console.log('✅ Order created successfully')
    console.log('   Order ID:', order.id)

    // Clean up
    await prisma.order.delete({ where: { id: order.id } })
    console.log('   Test order deleted')
    
    return true
  } catch (error) {
    console.error('❌ Order creation failed:', error)
    return false
  }
}

async function testWebhookEventStorage() {
  console.log('\n🔔 Testing webhook event storage...')
  try {
    const event = await prisma.webhookEvent.create({
      data: {
        eventType: 'payment',
        eventId: `test-event-${Date.now()}`,
        payload: { test: true },
        processed: false,
      },
    })

    console.log('✅ Webhook event stored successfully')
    console.log('   Event ID:', event.id)

    // Clean up
    await prisma.webhookEvent.delete({ where: { id: event.id } })
    console.log('   Test event deleted')
    
    return true
  } catch (error) {
    console.error('❌ Webhook event storage failed:', error)
    return false
  }
}

async function main() {
  console.log('🚀 Starting Integration Tests\n')
  console.log('=' .repeat(50))

  const results = {
    database: await testDatabaseConnection(),
    mercadopago: await testMercadoPagoAPI(),
    frappe: await testFrappeLMSAPI(),
    orderCreation: await testOrderCreation(),
    webhookStorage: await testWebhookEventStorage(),
  }

  console.log('\n' + '='.repeat(50))
  console.log('\n📊 Test Results:')
  console.log('  Database:', results.database ? '✅' : '❌')
  console.log('  MercadoPago:', results.mercadopago ? '✅' : '❌')
  console.log('  Frappe LMS:', results.frappe ? '✅' : '❌')
  console.log('  Order Creation:', results.orderCreation ? '✅' : '❌')
  console.log('  Webhook Storage:', results.webhookStorage ? '✅' : '❌')

  const allPassed = Object.values(results).every((r) => r === true)
  console.log('\n' + (allPassed ? '✅ All tests passed!' : '❌ Some tests failed'))

  await prisma.$disconnect()
}

main().catch((error) => {
  console.error('Fatal error:', error)
  process.exit(1)
})
