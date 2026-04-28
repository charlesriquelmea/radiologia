import Link from 'next/link'
import { XCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function CheckoutFailedPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
            <XCircle className="w-10 h-10 text-destructive" />
          </div>
        </div>

        <h1 className="font-serif text-3xl font-bold mb-4">
          Pago No Completado
        </h1>

        <p className="text-muted-foreground mb-6">
          No pudimos procesar tu pago. Por favor, intenta nuevamente o utiliza un método de pago diferente.
        </p>

        <div className="space-y-3">
          <Link href="/catalogo">
            <Button className="w-full">
              Volver al Catálogo
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" className="w-full">
              Ir al Inicio
            </Button>
          </Link>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          ¿Necesitas ayuda? Contáctanos en{' '}
          <a href="mailto:cursos@academiaimagenmedica.com" className="text-accent hover:underline">
            cursos@academiaimagenmedica.com
          </a>
        </p>
      </Card>
    </div>
  )
}
