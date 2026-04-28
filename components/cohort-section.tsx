'use client'

import { ArrowRight, Stethoscope, Users, Zap, Award, CheckCircle, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function CohortSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-b border-muted">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-balance">
            Especialización Reconocida en Radiología
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Certificación profesional con horas CME validadas. Cursos diseñados por radiólogos con práctica hospitalaria activa, avalados clínicamente para profesionales de la salud.
          </p>
        </div>

        {/* Program Overview */}
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-4">Academia de Radiología Certificada</h3>
            <p className="text-muted-foreground mb-4">
              Programa de especialización en imagen diagnóstica con certificación digital reconocida internacionalmente.
            </p>
            <p className="text-muted-foreground mb-6">
              Desde Radiología Convencional hasta Medicina Nuclear: domina las modalidades que necesitas para la práctica clínica moderna.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="text-accent font-bold">8 especialidades</span>
                <span className="text-muted-foreground">Disponibles para aprender</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-accent font-bold">30-60 horas CME</span>
                <span className="text-muted-foreground">Por especialización</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-accent font-bold">1.2K+</span>
                <span className="text-muted-foreground">Profesionales capacitados</span>
              </div>
            </div>
          </div>

          {/* Why Different */}
          <div className="bg-background rounded-lg p-8 border border-muted">
            <h4 className="font-serif text-xl font-bold mb-6">La Diferencia: Aprendizaje Clínico Real</h4>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-sm text-muted-foreground uppercase mb-2">Educación Tradicional:</p>
                <p className="text-foreground">Teoría desconectada de la práctica clínica. Certificados genéricos sin validación real.</p>
              </div>
              <div className="h-px bg-muted my-4" />
              <div>
                <p className="font-semibold text-sm text-muted-foreground uppercase mb-2">Nuestra Academia:</p>
                <p className="text-foreground">Casos clínicos reales. Enseñanza por radiólogos activos. Certificación CME avalada. Contenido que practicas el mismo día en tu hospital.</p>
              </div>
            </div>
          </div>
        </div>

        {/* What You Learn */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl font-bold mb-8 text-center">Especialidades que Dominarás</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                specialty: 'Modalidad 1',
                title: 'Radiología Convencional',
                desc: 'Rayos X: proyecciones, técnica, protección radiológica. 40 horas CME.',
                icon: TrendingUp,
              },
              {
                specialty: 'Modalidad 2',
                title: 'Tomografía Computada',
                desc: 'TC: protocolos, reconstrucciones, optimización de dosis. 60 horas CME.',
                icon: Zap,
              },
              {
                specialty: 'Modalidad 3',
                title: 'Resonancia Magnética',
                desc: 'RM: secuencias, seguridad, patología. 55 horas CME.',
                icon: Stethoscope,
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-background rounded-lg p-8 border border-muted">
                <div className="text-accent font-semibold text-sm mb-2">{item.specialty}</div>
                <h4 className="font-serif text-lg font-bold mb-3">{item.title}</h4>
                <p className="text-muted-foreground text-sm mb-4">{item.desc}</p>
                <item.icon className="w-6 h-6 text-accent opacity-50" />
              </div>
            ))}
          </div>
        </div>

        {/* Curriculum */}
        <div className="bg-background rounded-lg p-8 border border-muted mb-16">
          <h3 className="font-serif text-2xl font-bold mb-8">Contenido de Cada Curso</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-sm uppercase text-muted-foreground mb-4">Módulos Teóricos</h4>
              <p className="text-foreground">Fundamentos físicos, anatomía radiológica, fisiopatología clínica, protocolos diagnósticos.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase text-muted-foreground mb-4">Casos Clínicos</h4>
              <p className="text-foreground">Imágenes reales de pacientes, decisiones diagnósticas, diagnóstico diferencial.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase text-muted-foreground mb-4">Protección Radiológica</h4>
              <p className="text-foreground">Dosimetría, ALARA, seguridad ocupacional, normativas internacionales.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase text-muted-foreground mb-4">Sistemas RIS/PACS</h4>
              <p className="text-foreground">DICOM, flujos de trabajo digitales, integración hospitalaria, seguridad de datos.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase text-muted-foreground mb-4">Evaluaciones</h4>
              <p className="text-foreground">Quizzes, casos de diagnóstico, examen final práctico.</p>
            </div>
            <div>
              <h4 className="font-semibold text-sm uppercase text-muted-foreground mb-4">Certificado Digital</h4>
              <p className="text-foreground">Horas CME validadas, constancia descargable, perfil profesional digital.</p>
            </div>
          </div>
        </div>

        {/* Support */}
        <div className="mb-16">
          <h3 className="font-serif text-2xl font-bold mb-8 text-center">Ecosistema de Apoyo Profesional</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                level: 'Nivel 1',
                title: 'Comunidad de Expertos',
                desc: 'Foros con radiólogos especialistas para resolver dudas clínicas y compartir experiencias.',
                icon: Users,
              },
              {
                level: 'Nivel 2',
                title: 'Acceso a Especialistas',
                desc: 'Sesiones de preguntas y respuestas con instructores clínicos activos.',
                icon: Stethoscope,
              },
              {
                level: 'Nivel 3',
                title: 'Acceso de Por Vida',
                desc: 'Contenido siempre disponible. Actualizaciones incluidas sin costo adicional.',
                icon: Zap,
              },
            ].map((item, idx) => (
              <div key={idx} className="bg-background rounded-lg p-6 border border-muted">
                <div className="text-accent text-xs font-bold mb-2">{item.level}</div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Guarantee */}
        <div className="bg-accent/10 rounded-lg p-8 border border-accent/20 mb-16">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-serif text-xl font-bold mb-2">Garantía de Satisfacción 100%</h3>
              <p className="text-foreground">
                Si no quedas satisfecho con el contenido en los primeros 14 días, te devolveremos tu dinero sin preguntas. Tu confianza es nuestra prioridad.
              </p>
              <p className="text-muted-foreground text-sm mt-2">Sabemos que somos buenos. Punto.</p>
            </div>
          </div>
        </div>

        {/* Credibility */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Respaldado por Experiencia Clínica Real</h3>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-accent font-bold">8+</span>
                <span className="text-foreground">Especialidades radiológicas</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">1.2K+</span>
                <span className="text-foreground">Profesionales de la salud capacitados</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">4.9★</span>
                <span className="text-foreground">Calificación promedio en cursos</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">100%</span>
                <span className="text-foreground">Instructores con práctica hospitalaria activa</span>
              </li>
            </ul>
          </div>

          <div className="bg-background rounded-lg p-8 border border-muted">
            <h4 className="font-serif font-bold mb-4">Nuestra Filosofía</h4>
            <p className="text-muted-foreground text-sm mb-4">
              No enseñamos radiología desde libros. Enseñamos desde las salas de lectura de hospitales, desde PACS reales, desde decisiones clínicas que impactan a pacientes.
            </p>
            <p className="text-muted-foreground text-sm">
              Creemos que todo profesional de la salud merece acceso a educación de calidad. La especialización no debe ser un lujo — debe ser accesible.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-muted-foreground mb-6">
            Comienza tu especialización hoy. Aprende de expertos que viven la radiología cada día en centros médicos de referencia.
          </p>
          <Button asChild size="lg" className="gap-2">
            <Link href="/catalogo">
              Explorar Especialidades
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
