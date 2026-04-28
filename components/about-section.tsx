'use client'

import { ArrowRight, Stethoscope, Users, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function AboutSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 text-balance">
            Sobre nuestra Academia
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Una plataforma educativa fundada por profesionales de la salud con experiencia clínica activa. Enseñamos lo que practicamos cada día en hospitales, clínicas y centros de diagnóstico.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Story */}
          <div className="space-y-6">
            <div className="bg-card border border-muted rounded-xl p-8">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Nacida de la Necesidad
              </h3>
              <p className="text-foreground mb-4">
                Nuestros fundadores enfrentaban un problema: la educación radiológica de calidad no estaba al alcance de todos los profesionales. Muchas instituciones no ofrecen programas continuos, y los que existen, son dispendiosos o desactualizados.
              </p>
              <p className="text-foreground">
                En 2022, decidimos cambiar eso. Sabíamos cómo era el trabajo real en radiología — sus desafíos, sus estándares, sus responsabilidades clínicas. Y decidimos trasladar esa experiencia a cursos accesibles y certificados.
              </p>
            </div>

            <div className="bg-card border border-muted rounded-xl p-8">
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Contenido Verificado Clínicamente
              </h3>
              <p className="text-foreground">
                Cada módulo es diseñado por radiólogos, tecnólogos en imagen y especialistas con práctica hospitalaria activa. No enseñamos teoría desconectada — enseñamos lo que funciona en los quirófanos y salas de lectura de instituciones médicas reales.
              </p>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-6">
                <div className="text-3xl font-serif font-bold text-accent mb-2">1.2K+</div>
                <p className="text-sm text-foreground">Profesionales Capacitados</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
                <div className="text-3xl font-serif font-bold text-primary mb-2">8</div>
                <p className="text-sm text-foreground">Especialidades</p>
              </div>
              <div className="bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20 rounded-lg p-6">
                <div className="text-3xl font-serif font-bold text-accent mb-2">40+</div>
                <p className="text-sm text-foreground">Horas CME Disponibles</p>
              </div>
              <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-lg p-6">
                <div className="text-3xl font-serif font-bold text-primary mb-2">4.9★</div>
                <p className="text-sm text-foreground">Calificación Promedio</p>
              </div>
            </div>

            <div className="bg-card border border-muted rounded-xl p-8">
              <h3 className="text-xl font-serif font-bold text-foreground mb-4 flex items-center gap-2">
                <Stethoscope className="w-5 h-5 text-accent" />
                Nuestra Misión
              </h3>
              <p className="text-foreground mb-4">
                Democratizar el acceso a educación radiológica de calidad. Creemos que todo profesional de la salud debe tener acceso a capacitación especializada, certificada y avalada por expertos clínicos.
              </p>
              <p className="text-foreground font-semibold text-accent">
                Formando a los profesionales de imagen médica del futuro.
              </p>
            </div>
          </div>
        </div>

        {/* Philosophy */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12 border-t border-muted">
          <div className="text-center">
            <div className="inline-block p-3 bg-accent/10 rounded-lg mb-4">
              <Stethoscope className="w-6 h-6 text-accent" />
            </div>
            <h4 className="text-lg font-serif font-bold text-foreground mb-2">
              Contenido Clínico Real
            </h4>
            <p className="text-foreground text-sm">
              Casos de la práctica clínica diaria. Imágenes reales de pacientes. Decisiones diagnósticas genuinas, no ejercicios teóricos.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-block p-3 bg-accent/10 rounded-lg mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <h4 className="text-lg font-serif font-bold text-foreground mb-2">
              Comunidad de Especialistas
            </h4>
            <p className="text-foreground text-sm">
              Conecta con radiólogos, tecnólogos y médicos de todo Latinoamérica. Comparte conocimiento, resuelve dudas, crece profesionalmente.
            </p>
          </div>

          <div className="text-center">
            <div className="inline-block p-3 bg-accent/10 rounded-lg mb-4">
              <Award className="w-6 h-6 text-accent" />
            </div>
            <h4 className="text-lg font-serif font-bold text-foreground mb-2">
              Certificación Reconocida
            </h4>
            <p className="text-foreground text-sm">
              Obtén constancia digital con horas CME validadas. Certificados respaldados por expertos clínicos y asociaciones radiológicas.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-foreground mb-6">
            Comienza tu especialización hoy. Aprende de expertos que viven la radiología cada día en centros médicos de referencia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/catalogo">
              <Button size="lg" className="gap-2">
                Explorar Especialidades
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Contáctanos
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
