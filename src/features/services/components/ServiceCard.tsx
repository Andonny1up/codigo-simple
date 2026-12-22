import { ArrowRight, Check, Globe, Layers, ShieldCheck } from 'lucide-react'
import type { ServiceItem } from '@/types/site'
import { buildWhatsAppUrl } from '@/utils/whatsapp'

interface ServiceCardProps {
  service: ServiceItem
}

const iconMap = {
  globe: Globe,
  layers: Layers,
  shield: ShieldCheck,
} as const

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = iconMap[service.icon]
  const quoteUrl = buildWhatsAppUrl(service.whatsappMessage)

  return (
    <article className="surface-card-light group flex h-full flex-col justify-between p-7">
      <div>
        <div className="flex items-center justify-between">
          <span className="inline-flex h-12 w-12 items-center justify-center border border-[#0284c7]/25 bg-[#0284c7]/8 text-[#0284c7] transition-colors group-hover:border-[#0284c7] group-hover:bg-[#0284c7] group-hover:text-white">
            <Icon className="h-5.5 w-5.5" strokeWidth={2} />
          </span>

          <span className="font-mono text-sm font-bold tracking-widest text-slate-400">
            {service.number}
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-950">
          <span className="mr-1.5 text-[#0284c7]">{service.number}.</span>
          {service.title}
        </h3>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
          {service.description}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-5">
          {service.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-slate-700"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#0284c7]"
                strokeWidth={2.5}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 pt-2">
        <a
          href={quoteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#0284c7] transition-colors hover:text-slate-950"
        >
          <span>Solicitar cotización</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </article>
  )
}
