import { Client } from '@/types'
import { getClientReports } from '@/lib/cosmic'
import ReportsList from './ReportsList'

interface ClientDashboardProps {
  client: Client;
}

export default async function ClientDashboard({ client }: ClientDashboardProps) {
  const reports = await getClientReports(client.id)
  const activeServices = client.metadata.active_services || []
  
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-xl p-8 mb-8">
          <div className="flex items-center gap-4 mb-4">
            {client.metadata.client_logo && (
              <img
                src={`${client.metadata.client_logo.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={client.title}
                className="w-16 h-16 rounded-full bg-white object-cover"
                width={60}
                height={60}
              />
            )}
            <div>
              <h1 className="text-3xl font-bold">
                Bienvenido, {client.metadata.client_name}
              </h1>
              <p className="text-white/80">
                {client.metadata.company_name}
              </p>
            </div>
          </div>
        </div>
        
        {/* Service Modules */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {activeServices.includes('Community Manager') && (
            <div className="card">
              <div className="text-4xl mb-3">📱</div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Community Manager
              </h2>
              <p className="text-gray-600 mb-4">
                Reportes mensuales, calendario de contenido y análisis
              </p>
              <button className="text-primary font-semibold hover:underline">
                Ver detalles →
              </button>
            </div>
          )}
          
          {activeServices.includes('Web Development') && (
            <div className="card">
              <div className="text-4xl mb-3">💻</div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Desarrollo Web
              </h2>
              <p className="text-gray-600 mb-4">
                Estado del proyecto, staging y tickets de soporte
              </p>
              <button className="text-primary font-semibold hover:underline">
                Ver detalles →
              </button>
            </div>
          )}
          
          {activeServices.includes('POS System') && (
            <div className="card">
              <div className="text-4xl mb-3">🏪</div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Sistema POS
              </h2>
              <p className="text-gray-600 mb-4">
                Acceso al sistema, manuales y soporte técnico
              </p>
              <button className="text-primary font-semibold hover:underline">
                Ver detalles →
              </button>
            </div>
          )}
        </div>
        
        {/* Reports Section */}
        <div className="card">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Reportes Mensuales
          </h2>
          <ReportsList reports={reports} />
        </div>
        
        {/* Announcements */}
        <div className="card mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Anuncios
          </h2>
          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-4">
            <p className="text-blue-900">
              <strong>Nuevas funcionalidades disponibles:</strong> Ya puedes descargar todos tus reportes desde el portal.
            </p>
          </div>
          <div className="bg-green-50 border-l-4 border-green-400 p-4">
            <p className="text-green-900">
              <strong>Este mes trabajaremos en:</strong> Optimización de campañas publicitarias y actualización del sitio web.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}