import { ArrowUpRight, BookOpen, Boxes, Check } from 'lucide-react'
import type { OwnProductItem } from '@/types/site'

interface ProductCardProps {
  product: OwnProductItem
}

const iconMap = {
  boxes: Boxes,
  book: BookOpen,
} as const

export function ProductCard({ product }: ProductCardProps) {
  const Icon = iconMap[product.icon]

  return (
    <article className="surface-card-light group relative flex h-full flex-col justify-between overflow-hidden p-7 sm:p-8">
      {/* Crisp Celeste Top Accent Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-[#0284c7]"
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center border border-[#0284c7]/25 bg-[#0284c7]/8 text-[#0284c7] transition-colors group-hover:bg-[#0284c7] group-hover:text-white">
            <Icon className="h-6 w-6" strokeWidth={1.9} />
          </div>

          <span className="inline-flex items-center gap-1.5 border border-[#0284c7]/25 bg-[#0284c7]/8 px-3 py-1 text-xs font-bold text-[#0284c7] uppercase">
            <span className="h-1.5 w-1.5 bg-[#0284c7]" aria-hidden="true" />
            {product.badge}
          </span>
        </div>

        <h3 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-950">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-semibold text-[#0284c7]">
          {product.tagline}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          {product.description}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
          {product.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-sm text-slate-700"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]"
                strokeWidth={2.5}
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
        <span className="font-mono text-xs font-medium text-slate-500">
          {product.urlLabel}
        </span>

        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 border border-[#0284c7] bg-[#0284c7] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-sky-700 sm:text-sm"
        >
          <span>Visitar plataforma</span>
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </article>
  )
}
