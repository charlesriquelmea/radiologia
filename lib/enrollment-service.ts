import { frappeClient } from './frappe-client'
import { prisma } from './db'
import type { EnrollmentResult } from './types-integration'

export async function enrollUserInCourse(
  orderId: string,
  courseSlug: string,
  customerEmail: string,
  customerName: string
): Promise<EnrollmentResult> {
  try {
    // 1. Check if user exists in Frappe
    let frappeUser = await frappeClient.getUser(customerEmail)
    let temporaryPassword: string | undefined

    // 2. Create user if doesn't exist
    if (!frappeUser) {
      console.log('[Enrollment] Creating new Frappe user:', customerEmail)
      
      const [firstName, ...lastNameParts] = customerName.split(' ')
      const lastName = lastNameParts.join(' ')

      const createResult = await frappeClient.createUser({
        email: customerEmail,
        first_name: firstName || customerName,
        last_name: lastName,
        send_welcome_email: false,
      })

      if (!createResult) {
        return {
          success: false,
          error: 'Failed to create user in Frappe LMS',
        }
      }

      frappeUser = createResult.user
      temporaryPassword = createResult.temporaryPassword
    }

    // 3. Get course from Frappe
    const frappeCourse = await frappeClient.getCourse(courseSlug)
    if (!frappeCourse) {
      return {
        success: false,
        error: `Course not found in Frappe LMS: ${courseSlug}`,
      }
    }

    // 4. Check if already enrolled
    const isEnrolled = await frappeClient.checkEnrollment(frappeUser.email, frappeCourse.name)
    if (isEnrolled) {
      console.log('[Enrollment] User already enrolled:', customerEmail, courseSlug)
      
      // Update order as enrolled
      await prisma.order.update({
        where: { id: orderId },
        data: {
          frappeUserId: frappeUser.email,
          frappeEnrolled: true,
        },
      })

      return {
        success: true,
        frappeUserId: frappeUser.email,
      }
    }

    // 5. Enroll user in course
    console.log('[Enrollment] Enrolling user:', customerEmail, 'in', courseSlug)
    const enrollment = await frappeClient.enrollUser(frappeUser.email, frappeCourse.name)

    if (!enrollment) {
      return {
        success: false,
        error: 'Failed to enroll user in course',
      }
    }

    // 6. Update order with enrollment info
    await prisma.order.update({
      where: { id: orderId },
      data: {
        frappeUserId: frappeUser.email,
        frappeEnrolled: true,
        enrollmentError: null,
      },
    })

    console.log('[Enrollment] Successfully enrolled:', customerEmail, 'in', courseSlug)

    return {
      success: true,
      frappeUserId: frappeUser.email,
      enrollmentId: enrollment.name,
      temporaryPassword,
    }
  } catch (error) {
    console.error('[Enrollment] Error enrolling user:', error)

    // Update order with error
    await prisma.order.update({
      where: { id: orderId },
      data: {
        enrollmentError: error instanceof Error ? error.message : 'Unknown error',
      },
    })

    return {
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function retryFailedEnrollments(): Promise<{
  processed: number
  succeeded: number
  failed: number
}> {
  const failedOrders = await prisma.order.findMany({
    where: {
      paymentStatus: 'APPROVED',
      frappeEnrolled: false,
    },
    take: 50, // Process in batches
  })

  let succeeded = 0
  let failed = 0

  for (const order of failedOrders) {
    const result = await enrollUserInCourse(
      order.id,
      order.courseSlug,
      order.customerEmail,
      order.customerName || order.customerEmail
    )

    if (result.success) {
      succeeded++
    } else {
      failed++
    }
  }

  return {
    processed: failedOrders.length,
    succeeded,
    failed,
  }
}
