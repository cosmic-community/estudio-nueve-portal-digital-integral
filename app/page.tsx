import { getPageBySlug } from '@/lib/cosmic'
import { Page } from '@/types'
import Hero from '@/components/Hero'
import ServiceCards from '@/components/ServiceCards'
import CTASection from '@/components/CTASection'

export default async function HomePage() {
  const homePage = await getPageBySlug('home') as Page | null
  
  if (!homePage) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1>Página no encontrada</h1>
        <p className="mt-4 text-gray-600">La página de inicio no está disponible.</p>
      </div>
    )
  }
  
  return (
    <>
      <Hero page={homePage} />
      <ServiceCards />
      <CTASection />
    </>
  )
}