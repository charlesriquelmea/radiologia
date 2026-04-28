import type {
  MercadoPagoPreference,
  MercadoPagoItem,
  MercadoPagoPayment,
} from './types-integration'

const MP_ACCESS_TOKEN = process.env.MERCADOPAGO_ACCESS_TOKEN
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'

if (!MP_ACCESS_TOKEN) {
  console.warn('[MercadoPago] MERCADOPAGO_ACCESS_TOKEN not configured')
}

class MercadoPagoClient {
  private accessToken: string
  private baseUrl: string = 'https://api.mercadopago.com'

  constructor() {
    this.accessToken = MP_ACCESS_TOKEN || ''
  }

  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.accessToken}`,
    }
  }

  async createPreference(data: {
    items: MercadoPagoItem[]
    payer?: {
      email: string
      name?: string
      phone?: {
        number?: string
      }
    }
    external_reference?: string
    notification_url?: string
    back_urls?: {
      success?: string
      failure?: string
      pending?: string
    }
    auto_return?: 'approved' | 'all'
    metadata?: Record<string, any>
  }): Promise<MercadoPagoPreference | null> {
    try {
      const response = await fetch(`${this.baseUrl}/checkout/preferences`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          ...data,
          statement_descriptor: 'Academia Radiología',
          notification_url: data.notification_url || `${BASE_URL}/api/webhooks/mercadopago`,
          back_urls: {
            success: data.back_urls?.success || `${BASE_URL}/checkout/success`,
            failure: data.back_urls?.failure || `${BASE_URL}/checkout/failed`,
            pending: data.back_urls?.pending || `${BASE_URL}/checkout/pending`,
          },
          auto_return: data.auto_return || 'approved',
        }),
      })

      if (!response.ok) {
        const error = await response.text()
        console.error('[MercadoPago] Error creating preference:', error)
        throw new Error(`MercadoPago API error: ${response.status}`)
      }

      return response.json()
    } catch (error) {
      console.error('[MercadoPago] Error creating preference:', error)
      return null
    }
  }

  async getPayment(paymentId: string): Promise<MercadoPagoPayment | null> {
    try {
      const response = await fetch(`${this.baseUrl}/v1/payments/${paymentId}`, {
        headers: this.getHeaders(),
      })

      if (!response.ok) {
        const error = await response.text()
        console.error('[MercadoPago] Error fetching payment:', error)
        return null
      }

      return response.json()
    } catch (error) {
      console.error('[MercadoPago] Error fetching payment:', error)
      return null
    }
  }

  async refundPayment(paymentId: string, amount?: number): Promise<boolean> {
    try {
      const body = amount ? JSON.stringify({ amount }) : undefined

      const response = await fetch(`${this.baseUrl}/v1/payments/${paymentId}/refunds`, {
        method: 'POST',
        headers: this.getHeaders(),
        body,
      })

      if (!response.ok) {
        const error = await response.text()
        console.error('[MercadoPago] Error refunding payment:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('[MercadoPago] Error refunding payment:', error)
      return false
    }
  }
}

export const mercadopagoClient = new MercadoPagoClient()
