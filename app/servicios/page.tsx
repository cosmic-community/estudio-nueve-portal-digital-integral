import ServiceDetail from '@/components/ServiceDetail'

export default function ServiciosPage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Nuestros Servicios
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Soluciones digitales integrales para potenciar tu negocio
          </p>
        </div>
        
        <div className="space-y-24">
          <ServiceDetail
            id="cm"
            title="Community Manager"
            description="Gestión profesional de tus redes sociales con estrategia y resultados medibles"
            features={[
              'Gestión de Redes (Facebook, Instagram, etc.)',
              'Creación de Contenido y Calendarios',
              'Informes Mensuales de Rendimiento',
              'Estrategia de Marca',
              'Respuesta a comentarios y mensajes',
              'Análisis de competencia'
            ]}
            icon="📱"
          />
          
          <ServiceDetail
            id="web"
            title="Desarrollo Web"
            description="Sitios web profesionales con diseño a medida y tecnología moderna"
            features={[
              'Diseño y Desarrollo a Medida',
              'Sitios con Panel de Administración',
              'Landing Pages optimizadas',
              'Hosting y Mantenimiento',
              'Optimización SEO',
              'Responsive Design'
            ]}
            icon="💻"
          />
          
          <ServiceDetail
            id="pos"
            title="Sistemas POS"
            description="Soluciones completas para gestionar tu negocio de forma eficiente"
            features={[
              'Sistema para gestionar ventas, inventario y clientes',
              'Integración con terminales de pago',
              'Capacitación y Soporte',
              'Reportes en tiempo real',
              'Gestión de empleados',
              'Múltiples métodos de pago'
            ]}
            icon="🏪"
          />
        </div>
      </div>
    </div>
  )
}