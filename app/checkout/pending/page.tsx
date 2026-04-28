import Link from 'next/link'
import { Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function CheckoutPendingPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
            <Clock className="w-10 h-10 text-accent" />
          </div>
        </div>

        <h1 className="font-serif text-3xl font-bold mb-4">
          Pago Pendiente
        </h1>

        <p className="text-muted-foreground mb-6">
          Tu pago está siendo procesado. Te notificaremos por correo electrónico cuando se complete la transacción.
        </p>

        <div className="space-y-3">
          <Link href="/" className="block">
            <Button className="w-full">
              Volver al Inicio
            </Button>
          </Link>
        </div>

        <p className="text-sm text-muted-foreground mt-6">
          Tiempo estimado de procesamiento: 24-48 horas
        </p>
      </Card>
    </div>
  )
}
