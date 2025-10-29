import { getClientsWithPortalAccess } from '@/lib/cosmic'
import { Client } from '@/types'
import ClientDashboard from '@/components/ClientDashboard'

export default async function PortalPage() {
  const clients = await getClientsWithPortalAccess() as Client[]
  
  // For demo purposes, we'll show the first client's dashboard
  // In a real app, this would require authentication
  const demoClient = clients[0]
  
  if (!demoClient) {
    return (
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Portal de Cliente</h1>
          <p className="text-gray-600 mb-8">
            Inicia sesión para acceder a tu portal personalizado
          </p>
          <div className="card">
            <form className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                  Contraseña
                </label>
                <input
                  type="password"
                  id="password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Iniciar Sesión
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }
  
  return <ClientDashboard client={demoClient} />
}