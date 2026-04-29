"use client"

import Link from 'next/link'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Suspense } from 'react'

function SuccessContent() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-accent" />
          </div>
        </div>

        <h1 className="font-serif text-3xl font-bold mb-4">
          ¡Pago Exitoso!
        </h1>

        <p className="text-muted-foreground mb-6">
          Tu pago ha sido procesado correctamente. En los próximos minutos recibirás un correo con las instrucciones de acceso a tu curso.
        </p>

        <div className="space-y-3">
          <Link href="/">
            <Button className="w-full">
              Volver al Inicio
            </Button>
          </Link>
          <Link href="/catalogo">
            <Button variant="outline" className="w-full">
              Ver Más Cursos
            </Button>
          </Link>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          ¿No recibiste el correo? Revisa tu bandeja de spam o contáctanos en{' '}
          <a href="mailto:cursos@academiaimagenmedica.com" className="text-accent hover:underline">
            cursos@academiaimagenmedica.com
          </a>
        </p>
      </Card>
    </div>
  )
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Cargando...</div>}>
      <SuccessContent />
    </Suspense>
  )
}
