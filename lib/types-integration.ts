// Integration Types for MercadoPago + Frappe LMS

export interface FrappeCourse {
  name: string
  title: string
  short_introduction?: string
  description?: string
  image?: string
  published: boolean
  upcoming: boolean
  price?: number
  currency?: string
  course_code?: string
  duration?: string
  instructor?: string
  instructor_name?: string
}

export interface FrappeUser {
  name: string
  email: string
  first_name?: string
  last_name?: string
  full_name?: string
  enabled: boolean
}

export interface FrappeEnrollment {
  name: string
  student: string
  course: string
  enrollment_date: string
  progress?: number
}

export interface FrappeAPIResponse<T> {
  data?: T
  message?: string
  exc?: string
  exc_type?: string
}

export interface MercadoPagoPreference {
  id: string
  init_point: string
  sandbox_init_point?: string
  collector_id?: number
  client_id?: string
  date_created?: string
}

export interface MercadoPagoItem {
  id: string
  title: string
  description?: string
  picture_url?: string
  category_id?: string
  quantity: number
  currency_id: string
  unit_price: number
}

export interface MercadoPagoPayment {
  id: number
  status: 'pending' | 'approved' | 'authorized' | 'in_process' | 'in_mediation' | 'rejected' | 'cancelled' | 'refunded' | 'charged_back'
  status_detail: string
  transaction_amount: number
  currency_id: string
  date_created: string
  date_approved?: string
  payer: {
    email: string
    first_name?: string
    last_name?: string
    phone?: {
      number?: string
    }
  }
  payment_method_id?: string
  payment_type_id?: string
  external_reference?: string
  metadata?: Record<string, any>
}

export interface MercadoPagoWebhookNotification {
  id: number
  live_mode: boolean
  type: string
  date_created: string
  application_id: number
  user_id: number
  version: number
  api_version: string
  action: string
  data: {
    id: string
  }
}

export interface CreateOrderRequest {
  courseSlug: string
  customerEmail: string
  customerName?: string
  customerPhone?: string
  metadata?: Record<string, any>
}

export interface CreateOrderResponse {
  orderId: string
  checkoutUrl: string
  preferenceId: string
}

export interface EnrollmentResult {
  success: boolean
  frappeUserId?: string
  enrollmentId?: string
  error?: string
  temporaryPassword?: string
}

export interface OrderWithCourse {
  id: string
  createdAt: Date
  customerEmail: string
  customerName: string | null
  courseSlug: string
  courseTitle: string
  coursePrice: number
  paymentStatus: string
  mercadopagoPaymentId: string | null
  paidAmount: number | null
  currency: string
  frappeEnrolled: boolean
  credentialsSent: boolean
}
