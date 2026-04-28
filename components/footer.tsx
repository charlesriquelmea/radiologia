import { Mail, Linkedin, Github } from 'lucide-react'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-serif font-semibold mb-4">Academia Radiología</h3>
            <p className="text-sm text-muted-foreground">
              Cursos certificados en radiología, imagen diagnóstica y protección radiológica para profesionales de la salud.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Cursos</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/catalogo" className="text-muted-foreground hover:text-accent transition-colors">Todas las Especialidades</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-accent transition-colors">Protección Radiológica</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-accent transition-colors">DICOM & PACS</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-accent transition-colors">Términos de Servicio</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-accent transition-colors">Privacidad</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-accent transition-colors">Política de Reembolso</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="w-4 h-4" />
                cursos@academiaimagenmedica.com
              </li>
              <li className="flex items-center gap-2">
                <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  <Linkedin className="w-4 h-4" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-accent transition-colors">
                  <Github className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2024 Academia de Radiología. Formando a los profesionales de imagen médica del futuro.</p>
        </div>
      </div>
    </footer>
  )
}
