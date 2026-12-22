import { ArrowRight, ArrowUpRight, Check, Globe, Lock } from 'lucide-react'
import { useState } from 'react'
import type { PortfolioProject } from '@/types/site'
import { buildWhatsAppUrl } from '@/utils/whatsapp'

interface PortfolioCardProps {
  project: PortfolioProject
}

export function PortfolioCard({ project }: PortfolioCardProps) {
  const [imageError, setImageError] = useState(false)
  const quoteUrl = buildWhatsAppUrl(project.quoteMessage)

  return (
    <article className="surface-card surface-card-hover group overflow-hidden">
      <div className="grid items-stretch lg:grid-cols-12">
        {/* Left Column (Desktop): Sleek Dark Browser Showcase */}
        <div className="flex items-center bg-[#070d1b] p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-slate-400/15 lg:p-7">
          <div className="w-full overflow-hidden rounded-lg border border-slate-700/80 bg-[#050912] shadow-2xl shadow-black/70">
            {/* Dark Browser Top Bar with Classic Window Circles */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-800 bg-[#0b1220] px-4 py-3">
              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-sky-400/80" />
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded bg-[#060b16] px-3 py-1 text-[11px] font-medium text-slate-300 ring-1 ring-slate-700/70 transition-colors hover:text-[#38bdf8] sm:max-w-[260px]"
              >
                <Lock className="h-3 w-3 shrink-0 text-[#38bdf8]" />
                <span className="truncate">{project.domainLabel}</span>
              </a>

              <div className="hidden w-12 sm:block" aria-hidden="true" />
            </div>

            {/* Viewport Screenshot */}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir ${project.title} en una nueva pestaña`}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-[#090f1d]"
            >
              {project.imageUrl && !imageError ? (
                <img
                  src={project.imageUrl}
                  alt={`Vista previa de ${project.title}`}
                  loading="lazy"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0c1425] via-[#0f172a] to-[#090f1d] p-6 text-center">
                  <span className="inline-flex h-12 w-12 items-center justify-center border border-[#38bdf8]/25 bg-[#38bdf8]/10 text-[#38bdf8]">
                    <Globe className="h-6 w-6" />
                  </span>
                  <p className="mt-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {project.rubro}
                  </p>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#050912]/65 to-transparent"
              />
            </a>
          </div>
        </div>

        {/* Right Column (Desktop): Editorial Project Content */}
        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold tracking-[0.14em] text-[#38bdf8] uppercase">
                {project.rubro}
              </span>
              <span className="border border-slate-400/20 bg-[#090f1d]/75 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                {project.category}
              </span>
            </div>

            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              {project.title}
            </h3>

            <p className="mt-4 text-sm leading-relaxed text-slate-300/90 sm:text-base">
              {project.description}
            </p>

            {/* Key Business Deliverables */}
            <ul
              className="mt-6 space-y-2.5 border-t border-slate-400/15 pt-5"
              aria-label="Aspectos destacados del proyecto"
            >
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#38bdf8]"
                    strokeWidth={2.5}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-400/15 pt-6">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#38bdf8] bg-[#38bdf8] px-5 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-sky-300 sm:text-sm"
            >
              <span>Visitar sitio</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={quoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-200 transition-colors hover:text-[#38bdf8] sm:text-sm"
            >
              <span>Quiero algo similar</span>
              <ArrowRight className="h-4 w-4 text-[#38bdf8] transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
