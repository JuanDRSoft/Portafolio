'use client'

import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MouseEvent, useState } from 'react'
import { scrollToSection } from '@/utils/functions'
import LOGO from '../public/logo.png'

const DESKTOP_NAV_ITEMS = [
  { label: 'Servicios', href: '/#servicios', sectionId: 'servicios' },
  { label: 'Casos de Éxito', href: '/#casos', sectionId: 'casos' },
  { label: 'Proceso', href: '/#proceso', sectionId: 'proceso' },
  { label: 'Stack', href: '/#stack', sectionId: 'stack' },
  { label: 'Clientes', href: '/#resenas', sectionId: 'resenas' },
  { label: 'Herramientas', href: '/herramientas' },
  { label: 'About Us', href: '/about-us' }
]

const MOBILE_NAV_ITEMS = [
  { label: 'Servicios', href: '/#servicios', sectionId: 'servicios' },
  { label: 'Casos de Éxito', href: '/#casos', sectionId: 'casos' },
  { label: 'Cómo Trabajamos', href: '/#proceso', sectionId: 'proceso' },
  { label: 'Stack & Arquitectura', href: '/#stack', sectionId: 'stack' },
  { label: 'Respaldo Internacional', href: '/#resenas', sectionId: 'resenas' },
  { label: 'Herramientas Gratis', href: '/herramientas' },
  { label: 'About Us', href: '/about-us' }
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, sectionId?: string) => {
    setMenuOpen(false)
    if (sectionId && pathname === '/') {
      e.preventDefault()
      scrollToSection(sectionId)
    }
  }

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-800/70 bg-[#070B14]/80 backdrop-blur-xl print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-3.5 flex items-center justify-between">
        {/* Logo Estudio */}
        <Link href="/" onClick={() => setMenuOpen(false)} className="flex items-center group">
          <Image
            src={LOGO}
            alt="JuanDRSoft — Estudio de Desarrollo de Software en Colombia"
            priority
            className="h-20 w-auto object-contain group-hover:scale-105 transition-transform"
          />
        </Link>

        {/* Enlaces Desktop */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
          {DESKTOP_NAV_ITEMS.map((item) => {
            const isActive =
              !item.sectionId && (pathname === item.href || pathname.startsWith(`${item.href}/`))
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.sectionId)}
                className={`transition-colors ${
                  isActive ? 'text-white font-semibold' : 'hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA Navbar + Botón Menú Móvil */}
        <div className="flex items-center gap-3">
          <Link
            href="/#cotizar"
            onClick={(e) => handleLinkClick(e, 'cotizar')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-lg shadow-blue-600/25 transition-all active:scale-95"
          >
            <span>Cotizar</span>
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-xl border border-slate-800 bg-slate-900/70 text-slate-300 hover:text-white cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú Móvil Desplegable */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-[#070B14]/95 backdrop-blur-xl px-4 pt-3 pb-5 space-y-2">
          {MOBILE_NAV_ITEMS.map((item) => {
            const isActive =
              !item.sectionId && (pathname === item.href || pathname.startsWith(`${item.href}/`))
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.sectionId)}
                className={`block px-3 py-2.5 rounded-lg font-medium transition-colors ${isActive
                  ? 'bg-slate-800/80 text-white'
                  : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}

export default Header
