import { Globe, Mail, Phone } from 'lucide-react'
import Link from 'next/link'
import LOGO from '../public/logo.png'
import Image from 'next/image'


const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050810] py-12 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-slate-800/70">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Image
                src={LOGO}
                alt="JuanDRSoft — Estudio de Desarrollo de Software en Colombia"
                priority
                className="h-20 w-auto object-contain group-hover:scale-105 transition-transform"
              />
            </Link>
            <p className="mt-3 text-sm text-slate-400 max-w-md">
              Estudio de ingeniería de software, plataformas SaaS, aplicaciones móviles y
              automatización inteligente para empresas en crecimiento.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 text-sm">
            <a
              href="mailto:juandrsoft@gmail.com"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>juandrsoft@gmail.com</span>
            </a>
            <a
              href="https://wa.me/573145873108"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-cyan-400" />
              <span>+57 314 587 3108</span>
            </a>
            <div className="flex items-center gap-2 text-slate-400">
              <Globe className="w-4 h-4 text-slate-500" />
              <span>Armenia, Colombia · Remoto Global</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} JuanDRSoft. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-5 gap-y-2.5">
            <a
              href="https://github.com/JuanDRSoft"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/company/juandrsoft"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors"
            >
              LinkedIn
            </a>
            <Link href="/#servicios" className="hover:text-slate-300 transition-colors">
              Servicios
            </Link>
            <Link href="/#casos" className="hover:text-slate-300 transition-colors">
              Casos de Éxito
            </Link>
            <Link href="/herramientas" className="hover:text-slate-300 transition-colors">
              Herramientas
            </Link>
            <Link href="/herramientas/cotizador" className="hover:text-slate-300 transition-colors">
              Cotizador PDF
            </Link>
            <Link
              href="/herramientas/generador-qr"
              className="hover:text-slate-300 transition-colors"
            >
              Generador QR
            </Link>
            <Link
              href="/herramientas/cuenta-de-cobro"
              className="hover:text-slate-300 transition-colors"
            >
              Cuenta de Cobro
            </Link>
            <Link
              href="/herramientas/calculadora-roi-automatizacion"
              className="hover:text-slate-300 transition-colors"
            >
              Calculadora ROI
            </Link>
            <Link
              href="/herramientas/generador-codigo-barras"
              className="hover:text-slate-300 transition-colors"
            >
              Códigos de Barras
            </Link>
            <Link
              href="/herramientas/calculadora-iva"
              className="hover:text-slate-300 transition-colors"
            >
              Calculadora IVA
            </Link>
            <Link href="/about-us" className="hover:text-slate-300 transition-colors">
              About Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
