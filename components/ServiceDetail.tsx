interface ServiceDetailProps {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export default function ServiceDetail({ id, title, description, features, icon }: ServiceDetailProps) {
  return (
    <div id={id} className="scroll-mt-20">
      <div className="card max-w-4xl mx-auto">
        <div className="flex items-start gap-6">
          <div className="text-6xl flex-shrink-0">
            {icon}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              {title}
            </h2>
            <p className="text-xl text-gray-600 mb-6">
              {description}
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-accent text-xl flex-shrink-0">✓</span>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}