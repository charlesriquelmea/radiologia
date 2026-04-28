'use client'

import { useState } from 'react'
import { courses } from '@/lib/mock-data'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import Link from 'next/link'

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

function isValidName(name: string): boolean {
  return name.trim().length >= 3
}

export default function CheckoutPage() {
  const params = useParams()
  const slug = params.slug as string
  const course = courses.find((c) => c.slug === slug)

  const [paso, setPaso] = useState<1 | 2>(1)
  const [formData, setFormData] = useState({ nombre: '', email: '', emailConfirm: '', telefono: '' })
  const [errores, setErrores] = useState<Record<string, string>>({})
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!course) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center">
        <p>Curso no encontrado</p>
      </div>
    )
  }

  const validarCampos = () => {
    const nuevosErrores: Record<string, string> = {}

    if (!isValidName(formData.nombre)) {
      nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres'
    }
    if (!isValidEmail(formData.email)) {
      nuevosErrores.email = 'Ingresa un email válido'
    }
    if (formData.email !== formData.emailConfirm) {
      nuevosErrores.emailConfirm = 'Los emails no coinciden'
    }

    setErrores(nuevosErrores)
    return Object.keys(nuevosErrores).length === 0
  }

  const handleContinuar = () => {
    if (validarCampos()) {
      setPaso(2)
    }
  }

  const handlePagar = async () => {
    setIsProcessing(true)
    setError(null)

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          courseSlug: slug,
          customerEmail: formData.email,
          customerName: formData.nombre,
          customerPhone: formData.telefono || undefined,
        }),
      })

      if (!response.ok) {
        throw new Error('Error al crear la orden')
      }

      const data = await response.json()
      
      // Redirect to MercadoPago checkout
      window.location.href = data.checkoutUrl
    } catch (err) {
      console.error('[Checkout] Error creating order:', err)
      setError('Error al procesar el pago. Por favor intenta nuevamente.')
      setIsProcessing(false)
    }
  }

  const tieneErrores = Object.keys(errores).length > 0

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
          <Link href="/catalogo" className="text-accent text-sm hover:underline">
            ← Volver al Catálogo
          </Link>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Indicador de pasos */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="text-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${paso === 1 ? 'bg-accent text-primary-foreground' : 'bg-accent/20 text-accent'}`}>
              1
            </div>
            <p className={`text-xs mt-2 ${paso === 1 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
              Tus datos
            </p>
          </div>

          <div className={`flex-1 h-0.5 ${paso === 2 ? 'bg-accent' : 'bg-border'}`} />

          <div className="text-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${paso === 2 ? 'bg-accent text-primary-foreground' : 'bg-accent/20 text-accent'}`}>
              2
            </div>
            <p className={`text-xs mt-2 ${paso === 2 ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>
              Pago
            </p>
          </div>
        </div>

        {/* PASO 1 */}
        {paso === 1 && (
          <div className="space-y-6">
            {/* Order Summary */}
            <Card className="p-4 flex items-center gap-4">
              <img src={course.image} alt={course.title} className="w-16 h-16 rounded object-cover" />
              <div className="flex-1">
                <h3 className="font-semibold text-sm">{course.title}</h3>
                <p className="text-sm text-muted-foreground">${course.price.toLocaleString('es-MX')} MXN</p>
              </div>
            </Card>

            {/* Error Message */}
            {error && (
              <div className="bg-destructive/10 border border-destructive text-destructive rounded-lg p-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5" />
                <p className="text-sm">{error}</p>
              </div>
            )}

            {/* Formulario */}
            <Card className="p-6 space-y-6">
              <h2 className="font-serif font-bold text-lg">Completar Datos</h2>

              {/* Nombre */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Nombre completo <span className="text-destructive">*</span>
                </label>
                <Input
                  type="text"
                  value={formData.nombre}
                  onChange={(e) => {
                    const valor = e.target.value
                    setFormData({ ...formData, nombre: valor })
                    if (valor.length > 0) {
                      const nuevoError = !isValidName(valor) ? 'El nombre es muy corto' : ''
                      setErrores({ ...errores, nombre: nuevoError })
                    }
                  }}
                  onBlur={() => {
                    if (!formData.nombre) {
                      setErrores({ ...errores, nombre: 'Este campo es obligatorio' })
                    }
                  }}
                  placeholder="Juan Pérez"
                  className={errores.nombre ? 'border-destructive' : ''}
                />
                {errores.nombre && (
                  <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errores.nombre}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Email <span className="text-destructive">*</span>
                </label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    const valor = e.target.value
                    setFormData({ ...formData, email: valor })
                    if (valor.length > 0) {
                      const nuevoError = !isValidEmail(valor) ? 'Ingresa un email válido' : ''
                      setErrores({ ...errores, email: nuevoError })
                    }
                  }}
                  onBlur={() => {
                    if (!formData.email) {
                      setErrores({ ...errores, email: 'Este campo es obligatorio' })
                    }
                  }}
                  placeholder="juan@gmail.com"
                  className={errores.email ? 'border-destructive' : ''}
                />
                {errores.email && (
                  <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errores.email}
                  </p>
                )}
              </div>

              {/* Confirmar email */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Confirmar email <span className="text-destructive">*</span>
                </label>
                <Input
                  type="email"
                  value={formData.emailConfirm}
                  onChange={(e) => {
                    const valor = e.target.value
                    setFormData({ ...formData, emailConfirm: valor })
                    if (valor.length > 0 && formData.email) {
                      const nuevoError = valor !== formData.email ? 'Los emails no coinciden' : ''
                      setErrores({ ...errores, emailConfirm: nuevoError })
                    }
                  }}
                  onBlur={() => {
                    if (!formData.emailConfirm) {
                      setErrores({ ...errores, emailConfirm: 'Este campo es obligatorio' })
                    }
                  }}
                  placeholder="juan@gmail.com"
                  className={errores.emailConfirm ? 'border-destructive' : ''}
                />
                {errores.emailConfirm && (
                  <p className="text-xs text-destructive mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errores.emailConfirm}
                  </p>
                )}
              </div>

              {/* Teléfono (opcional) */}
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Teléfono <span className="text-muted-foreground text-xs">(opcional)</span>
                </label>
                <Input
                  type="tel"
                  value={formData.telefono}
                  onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                  placeholder="+52 55 1234 5678"
                />
              </div>

              <Button
                onClick={handleContinuar}
                disabled={tieneErrores || !formData.nombre || !formData.email || !formData.emailConfirm}
                className="w-full"
              >
                Continuar al pago →
              </Button>
            </Card>
          </div>
        )}

        {/* PASO 2 */}
        {paso === 2 && (
          <div className="space-y-6">
            {/* Checkmark */}
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <p className="font-semibold text-lg">Datos guardados</p>
            </div>

            {/* Resumen */}
            <Card className="p-6 space-y-4">
              <h2 className="font-serif font-bold text-lg mb-6">Resumen de Compra</h2>

              <div className="space-y-3 pb-6 border-b border-border">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Curso:</span>
                  <span className="font-semibold">{course.title}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Comprador:</span>
                  <span className="font-semibold">{formData.nombre}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-semibold">{formData.email}</span>
                </div>
                {formData.telefono && (
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Teléfono:</span>
                    <span className="font-semibold">{formData.telefono}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center pt-4">
                <span className="text-lg font-bold">Total:</span>
                <span className="text-2xl font-bold text-accent">${course.price.toLocaleString('es-MX')} MXN</span>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-destructive/10 border border-destructive text-destructive rounded-lg p-4 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              {/* Botón pagar */}
              <Button
                onClick={handlePagar}
                disabled={isProcessing}
                className="w-full bg-[#009EE3] hover:bg-[#0084c7] text-white font-bold py-3 mt-6"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Procesando...
                  </>
                ) : (
                  '💳 Pagar con MercadoPago'
                )}
              </Button>

              {/* Volver */}
              <button
                onClick={() => setPaso(1)}
                disabled={isProcessing}
                className="w-full text-accent hover:underline text-sm font-medium py-2 disabled:opacity-50"
              >
                ← Volver y editar datos
              </button>
            </Card>

            {/* Seguridad */}
            <div className="text-center text-xs text-muted-foreground space-y-2">
              <p>🔒 Pago 100% seguro con encriptación SSL</p>
              <p>No guardamos datos de tarjeta</p>
              <p className="text-xs">Visa · Mastercard · American Express · Tarjetas de débito</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
