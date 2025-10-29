import { ClientReport } from '@/types'

interface ReportsListProps {
  reports: ClientReport[];
}

export default function ReportsList({ reports }: ReportsListProps) {
  if (!reports || reports.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">No hay reportes disponibles aún</p>
        <p className="text-sm mt-2">Los reportes mensuales aparecerán aquí</p>
      </div>
    )
  }
  
  const getServiceIcon = (serviceType?: string) => {
    switch (serviceType) {
      case 'cm':
        return '📱'
      case 'web':
        return '💻'
      case 'pos':
        return '🏪'
      default:
        return '📊'
    }
  }
  
  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'review':
        return 'bg-yellow-100 text-yellow-800'
      case 'draft':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }
  
  const getStatusText = (status?: string) => {
    switch (status) {
      case 'delivered':
        return 'Entregado'
      case 'review':
        return 'En Revisión'
      case 'draft':
        return 'Borrador'
      default:
        return 'Sin estado'
    }
  }
  
  return (
    <div className="space-y-4">
      {reports.map((report) => (
        <div key={report.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4 flex-1">
              <div className="text-3xl">
                {getServiceIcon(report.metadata.service_type)}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {report.metadata.report_title || report.title}
                </h3>
                {report.metadata.report_month && (
                  <p className="text-sm text-gray-600 mb-2">
                    {new Date(report.metadata.report_month).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long'
                    })}
                  </p>
                )}
                {report.metadata.summary && (
                  <div 
                    className="text-gray-600 text-sm line-clamp-2"
                    dangerouslySetInnerHTML={{ __html: report.metadata.summary }}
                  />
                )}
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusBadge(report.metadata.status)}`}>
                {getStatusText(report.metadata.status)}
              </span>
              {report.metadata.report_pdf && (
                <a
                  href={report.metadata.report_pdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary-dark font-semibold text-sm flex items-center gap-1"
                >
                  <span>Descargar PDF</span>
                  <span>↓</span>
                </a>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}