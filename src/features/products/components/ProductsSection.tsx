import { SectionHeader } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'
import { ProductCard } from './ProductCard'

export function ProductsSection() {
  const { products } = siteConfig

  return (
    <section
      id="productos"
      className="bg-editorial-grid-light scroll-mt-24 border-y border-slate-200 bg-white py-20 text-slate-900 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={products.eyebrow}
          title={products.title}
          subtitle={products.subtitle}
          theme="light"
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {products.items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
