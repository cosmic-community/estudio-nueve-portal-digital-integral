import Link from 'next/link'
import { Page } from '@/types'

interface HeroProps {
  page: Page;
}

export default function Hero({ page }: HeroProps) {
  const { metadata } = page
  
  return (
    <div className="relative bg-gradient-to-r from-primary to-secondary text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>
      
      <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {metadata.hero_headline || page.title}
          </h1>
          
          {metadata.hero_description && (
            <p className="text-xl md:text-2xl mb-10 text-white/90">
              {metadata.hero_description}
            </p>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/portal" className="btn-primary bg-white text-primary hover:bg-gray-100">
              Acceder a Mi Portal
            </Link>
            <Link href="/contacto" className="btn-secondary border-white text-white hover:bg-white/10">
              Solicitar una Demo
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}