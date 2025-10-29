'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-3xl">9️⃣</span>
            <span className="text-2xl font-bold text-gray-900">
              Estudio Nueve
            </span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-600 hover:text-primary transition-colors">
              Inicio
            </Link>
            <Link href="/servicios" className="text-gray-600 hover:text-primary transition-colors">
              Servicios
            </Link>
            <Link href="/sobre-nosotros" className="text-gray-600 hover:text-primary transition-colors">
              Sobre Nosotros
            </Link>
            <Link href="/contacto" className="text-gray-600 hover:text-primary transition-colors">
              Contacto
            </Link>
            <Link href="/portal" className="btn-primary">
              Portal de Cliente
            </Link>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-600 hover:text-primary"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link 
              href="/" 
              className="block text-gray-600 hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link 
              href="/servicios" 
              className="block text-gray-600 hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Servicios
            </Link>
            <Link 
              href="/sobre-nosotros" 
              className="block text-gray-600 hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre Nosotros
            </Link>
            <Link 
              href="/contacto" 
              className="block text-gray-600 hover:text-primary transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </Link>
            <Link 
              href="/portal" 
              className="block btn-primary text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Portal de Cliente
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}