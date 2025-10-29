import Link from 'next/link'

export default function ServiceCards() {
  const services = [
    {
      icon: '📱',
      title: 'Community Manager',
      description: 'Gestión profesional de redes sociales con reportes mensuales y estrategia de marca',
      link: '/servicios#cm'
    },
    {
      icon: '💻',
      title: 'Desarrollo Web',
      description: 'Sitios web a medida con panel de administración, hosting y mantenimiento',
      link: '/servicios#web'
    },
    {
      icon: '🏪',
      title: 'Puntos de Venta',
      description: 'Sistema POS completo para gestionar ventas, inventario y clientes',
      link: '/servicios#pos'
    }
  ]
  
  return (
    <div className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones integrales para potenciar tu presencia digital
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <Link 
              key={index}
              href={service.link}
              className="service-card group"
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-200">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <div className="mt-6 text-primary font-semibold group-hover:translate-x-2 transition-transform duration-200">
                Ver más →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}