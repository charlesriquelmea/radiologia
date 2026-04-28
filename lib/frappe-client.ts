import type {
  FrappeCourse,
  FrappeUser,
  FrappeEnrollment,
  FrappeAPIResponse,
} from './types-integration'

const FRAPPE_API_URL = process.env.FRAPPE_API_URL
const FRAPPE_API_KEY = process.env.FRAPPE_API_KEY
const FRAPPE_API_SECRET = process.env.FRAPPE_API_SECRET

if (!FRAPPE_API_URL) {
  console.warn('[Frappe] FRAPPE_API_URL not configured')
}

class FrappeClient {
  private baseUrl: string
  private apiKey: string
  private apiSecret: string

  constructor() {
    this.baseUrl = FRAPPE_API_URL || ''
    this.apiKey = FRAPPE_API_KEY || ''
    this.apiSecret = FRAPPE_API_SECRET || ''
  }

  private getHeaders(): HeadersInit {
    return {
      'Content-Type': 'application/json',
      'Authorization': `token ${this.apiKey}:${this.apiSecret}`,
    }
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<FrappeAPIResponse<T>> {
    if (!this.baseUrl) {
      throw new Error('Frappe API URL not configured')
    }

    const url = `${this.baseUrl}${endpoint}`
    
    const response = await fetch(url, {
      ...options,
      headers: {
        ...this.getHeaders(),
        ...options.headers,
      },
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('[Frappe] API Error:', error)
      throw new Error(`Frappe API error: ${response.status} ${error}`)
    }

    return response.json()
  }

  // Course Methods
  async getCourse(courseName: string): Promise<FrappeCourse | null> {
    try {
      const result = await this.request<FrappeCourse>(
        `/api/resource/LMS Course/${courseName}`
      )
      return result.data || null
    } catch (error) {
      console.error('[Frappe] Error fetching course:', error)
      return null
    }
  }

  async listCourses(filters?: { published?: boolean }): Promise<FrappeCourse[]> {
    try {
      const params = new URLSearchParams()
      if (filters?.published !== undefined) {
        params.append('filters', JSON.stringify([['published', '=', filters.published ? 1 : 0]]))
      }
      params.append('fields', JSON.stringify(['*']))

      const result = await this.request<FrappeCourse[]>(
        `/api/resource/LMS Course?${params.toString()}`
      )
      return result.data || []
    } catch (error) {
      console.error('[Frappe] Error listing courses:', error)
      return []
    }
  }

  // User Methods
  async getUser(email: string): Promise<FrappeUser | null> {
    try {
      const result = await this.request<FrappeUser>(
        `/api/resource/User/${email}`
      )
      return result.data || null
    } catch (error) {
      console.error('[Frappe] Error fetching user:', error)
      return null
    }
  }

  async createUser(data: {
    email: string
    first_name: string
    last_name?: string
    send_welcome_email?: boolean
  }): Promise<{ user: FrappeUser; temporaryPassword?: string } | null> {
    try {
      // Generate a temporary password
      const temporaryPassword = this.generatePassword()

      const result = await this.request<FrappeUser>('/api/resource/User', {
        method: 'POST',
        body: JSON.stringify({
          email: data.email,
          first_name: data.first_name,
          last_name: data.last_name,
          send_welcome_email: data.send_welcome_email || false,
          new_password: temporaryPassword,
          enabled: 1,
        }),
      })

      if (!result.data) {
        return null
      }

      return {
        user: result.data,
        temporaryPassword,
      }
    } catch (error) {
      console.error('[Frappe] Error creating user:', error)
      return null
    }
  }

  // Enrollment Methods
  async enrollUser(userId: string, courseId: string): Promise<FrappeEnrollment | null> {
    try {
      const result = await this.request<FrappeEnrollment>('/api/resource/LMS Enrollment', {
        method: 'POST',
        body: JSON.stringify({
          student: userId,
          course: courseId,
          enrollment_date: new Date().toISOString().split('T')[0],
        }),
      })

      return result.data || null
    } catch (error) {
      console.error('[Frappe] Error enrolling user:', error)
      return null
    }
  }

  async checkEnrollment(userId: string, courseId: string): Promise<boolean> {
    try {
      const params = new URLSearchParams()
      params.append('filters', JSON.stringify([
        ['student', '=', userId],
        ['course', '=', courseId]
      ]))
      params.append('fields', JSON.stringify(['name']))

      const result = await this.request<FrappeEnrollment[]>(
        `/api/resource/LMS Enrollment?${params.toString()}`
      )

      return (result.data?.length || 0) > 0
    } catch (error) {
      console.error('[Frappe] Error checking enrollment:', error)
      return false
    }
  }

  // Utility Methods
  private generatePassword(length: number = 12): string {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*'
    let password = ''
    for (let i = 0; i < length; i++) {
      password += charset.charAt(Math.floor(Math.random() * charset.length))
    }
    return password
  }
}

export const frappeClient = new FrappeClient()
