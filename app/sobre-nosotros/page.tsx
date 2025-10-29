import { getPageBySlug } from '@/lib/cosmic'
import { Page } from '@/types'

export default async function AboutPage() {
  const aboutPage = await getPageBySlug('sobre-nosotros') as Page | null
  
  if (!aboutPage) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1>Página no encontrada</h1>
      </div>
    )
  }
  
  const { metadata } = aboutPage
  
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              {metadata.hero_headline || aboutPage.title}
            </h1>
            {metadata.hero_description && (
              <p className="text-xl text-white/90">
                {metadata.hero_description}
              </p>
            )}
          </div>
        </div>
      </div>
      
      {/* Featured Image */}
      {metadata.featured_image && (
        <div className="container mx-auto px-4 -mt-12">
          <div className="max-w-4xl mx-auto">
            <img
              src={`${metadata.featured_image.imgix_url}?w=1200&h=600&fit=crop&auto=format,compress`}
              alt={aboutPage.title}
              className="w-full h-96 object-cover rounded-xl shadow-2xl"
              width={1200}
              height={600}
            />
          </div>
        </div>
      )}
      
      {/* Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {metadata.content && (
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: metadata.content }}
            />
          )}
        </div>
      </div>
    </div>
  )
}