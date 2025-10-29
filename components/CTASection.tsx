import Link from 'next/link'

export default function CTASection() {
  return (
    <div className="bg-gradient-to-r from-primary to-secondary py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            ¿Listo para impulsar tu negocio?
          </h2>
          <p className="text-xl mb-10 text-white/90">
            Únete a nuestros clientes satisfechos y lleva tu presencia digital al siguiente nivel
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contacto"
              className="btn-primary bg-white text-primary hover:bg-gray-100"
            >
              Solicitar una Demo
            </Link>
            <Link 
              href="/servicios"
              className="btn-secondary border-white text-white hover:bg-white/10"
            >
              Ver Servicios
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}