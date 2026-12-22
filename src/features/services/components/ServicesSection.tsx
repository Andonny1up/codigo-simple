import { ArrowRight, Gauge, Globe, Smartphone } from 'lucide-react'
import { useEffect, useState } from 'react'
import { SectionHeader } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import {
  CommercialPreviewMockup,
  type PreviewMode,
} from './CommercialPreviewMockup'
import { ServiceCard } from './ServiceCard'

const previewTabs: Array<{
  id: PreviewMode
  label: string
  detail: string
  icon: typeof Globe
}> = [
  {
    id: 'comercial',
    label: 'Presencia comercial',
    detail: 'Estructura clara con botón directo a WhatsApp y mapa.',
    icon: Globe,
  },
  {
    id: 'catalogo',
    label: 'Adaptado a celular',
    detail: 'Catálogo ágil pensado para clientes desde redes sociales.',
    icon: Smartphone,
  },
  {
    id: 'velocidad',
    label: 'Velocidad y SSL',
    detail: 'Carga rápida, dominio propio y seguridad HTTPS activa.',
    icon: Gauge,
  },
]

export function ServicesSection() {
  const { services } = siteConfig
  const [activeMode, setActiveMode] = useState<PreviewMode>('comercial')
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const order: PreviewMode[] = ['comercial', 'catalogo', 'velocidad']
    const intervalId = window.setInterval(() => {
      setActiveMode((current) => {
        const nextIndex = (order.indexOf(current) + 1) % order.length
        return order[nextIndex]
      })
    }, 4500)

    return () => window.clearInterval(intervalId)
  }, [isPaused])

  const previewQuoteUrl = buildWhatsAppUrl(
    'Hola CodigoSimple.dev, quiero ver cómo quedaría una página web profesional adaptada a mi negocio.',
  )

  return (
    <section
      id="servicios"
      className="bg-editorial-grid-light scroll-mt-24 border-b border-slate-200 bg-white py-20 text-slate-900 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
          theme="light"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Interactive Animated Multi-Device Preview */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-12 border border-slate-200 bg-slate-50/90 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 border border-[#0284c7]/25 bg-[#0284c7]/8 px-3 py-1 text-xs font-bold tracking-[0.14em] text-[#0284c7] uppercase">
                <span className="h-1.5 w-1.5 bg-[#0284c7]" aria-hidden="true" />
                Vista interactiva
              </span>

              <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-950 sm:text-3xl">
                Así proyectamos tu negocio en PC y celular
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Preparamos tu presencia digital bajo un subdominio de vista
                previa como{' '}
                <span className="font-mono text-xs font-bold text-[#0284c7] sm:text-sm">
                  tunegocio.codigosimple.dev
                </span>{' '}
                antes de conectarlo a tu dominio oficial.
              </p>

              <div
                className="mt-6 space-y-2.5"
                role="tablist"
                aria-label="Cambiar enfoque de vista previa"
              >
                {previewTabs.map((tab) => {
                  const Icon = tab.icon
                  const isActive = activeMode === tab.id

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setIsPaused(true)
                        setActiveMode(tab.id)
                      }}
                      className={`flex w-full items-start gap-3 border p-3.5 text-left transition-all ${
                        isActive
                          ? 'border-[#0284c7] bg-white shadow-sm'
                          : 'border-slate-200 bg-white/60 hover:border-slate-300 hover:bg-white'
                      }`}
                    >
                      <span
                        className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center transition-colors ${
                          isActive
                            ? 'bg-[#0284c7] text-white'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span>
                        <span className="block text-sm font-bold text-slate-950">
                          {tab.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-relaxed text-slate-600">
                          {tab.detail}
                        </span>
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mt-6">
                <a
                  href={previewQuoteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#0284c7] bg-[#0284c7] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-sky-700"
                >
                  <span>Pedir propuesta visual</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <CommercialPreviewMockup activeMode={activeMode} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
