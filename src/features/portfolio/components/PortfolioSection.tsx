import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { SectionHeader } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'
import type { PortfolioCategory } from '@/types/site'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { PortfolioCard } from './PortfolioCard'

export function PortfolioSection() {
  const { portfolio } = siteConfig
  const [selectedCategory, setSelectedCategory] =
    useState<PortfolioCategory>('Todos')

  const filteredProjects =
    selectedCategory === 'Todos'
      ? portfolio.projects
      : portfolio.projects.filter(
          (project) => project.category === selectedCategory,
        )

  const demoWhatsAppUrl = buildWhatsAppUrl(
    siteConfig.contact.portfolioDemoMessage,
  )

  return (
    <section
      id="portafolio"
      className="scroll-mt-24 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow={portfolio.eyebrow}
            title={portfolio.title}
            subtitle={portfolio.subtitle}
          />

          {/* Square Segmented Corporate Filter Bar */}
          <div
            className="inline-flex flex-wrap items-center gap-1 border border-slate-400/20 bg-[#0f172a]/90 p-1.5"
            role="tablist"
            aria-label="Filtrar trabajos por categoría"
          >
            {portfolio.categories.map((category) => {
              const isActive = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? 'bg-[#38bdf8] text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Horizontal Showcase Cards (Image Left, Content Right on Desktop) */}
        <div className="mt-12 space-y-8">
          {filteredProjects.map((project) => (
            <PortfolioCard key={project.id} project={project} />
          ))}
        </div>

        {/* Discreet Industry Demo Callout */}
        <div className="surface-card mt-12 flex flex-col items-start justify-between gap-5 px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div className="max-w-2xl">
            <h3 className="text-base font-bold text-white sm:text-lg">
              {portfolio.demoCalloutTitle}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-300/90">
              {portfolio.demoCalloutText}
            </p>
          </div>

          <a
            href={demoWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 bg-[#10b981] px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-[#34d399]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            {portfolio.demoCalloutCta}
          </a>
        </div>
      </div>
    </section>
  )
}
