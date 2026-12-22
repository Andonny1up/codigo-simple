import { MainLayout } from '@/components/layout'
import { FinalCtaSection } from '@/features/contact'
import { FaqSection } from '@/features/faq'
import { HeroSection } from '@/features/hero'
import { LeadershipSection } from '@/features/leadership'
import { PortfolioSection } from '@/features/portfolio'
import { ProcessSection } from '@/features/process'
import { ProductsSection } from '@/features/products'
import { ServicesSection } from '@/features/services'

export function App() {
  return (
    <MainLayout>
      <HeroSection />
      <ServicesSection />
      <PortfolioSection />
      <ProductsSection />
      <ProcessSection />
      <FaqSection />
      <LeadershipSection />
      <FinalCtaSection />
    </MainLayout>
  )
}
