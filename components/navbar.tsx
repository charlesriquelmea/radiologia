'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ShoppingCart } from 'lucide-react'

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <span className="text-accent-foreground font-serif font-bold text-sm">AR</span>
          </div>
          <span className="hidden sm:inline font-serif font-semibold text-lg">Academia Radiología</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-sm font-medium hover:text-accent transition-colors">
            Inicio
          </Link>
          <Link href="/catalogo" className="text-sm font-medium hover:text-accent transition-colors">
            Cursos
          </Link>
          <Link href="#" className="text-sm font-medium hover:text-accent transition-colors">
            Academia
          </Link>
        </div>

        <Link href="/carrito">
          <Button size="sm" variant="ghost" className="relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-0 right-0 w-4 h-4 bg-accent text-accent-foreground rounded-full text-xs flex items-center justify-center">
              0
            </span>
          </Button>
        </Link>
      </div>
    </nav>
  )
}
