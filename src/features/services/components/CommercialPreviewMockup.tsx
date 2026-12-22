import {
  CheckCircle2,
  Gauge,
  Lock,
  MapPin,
  MessageCircle,
  Smartphone,
  Sparkles,
} from 'lucide-react'

export type PreviewMode = 'comercial' | 'catalogo' | 'velocidad'

interface CommercialPreviewMockupProps {
  activeMode?: PreviewMode
}

const modeContent: Record<
  PreviewMode,
  {
    badge: string
    headline: string
    subline: string
    mobileStatus: string
    metric: string
  }
> = {
  comercial: {
    badge: 'Presencia comercial activa',
    headline:
      'Tu marca visible en Google y redes sociales, lista para recibir consultas',
    subline:
      'Presentación clara de servicios, horarios y contacto inmediato sin intermediarios.',
    mobileStatus: 'Vista Móvil',
    metric: '99/100',
  },
  catalogo: {
    badge: 'Catálogo siempre actualizado',
    headline:
      'Tus productos y servicios organizados para consultar en segundos',
    subline:
      'Navegación fluida desde el celular con acceso directo a cada consulta por WhatsApp.',
    mobileStatus: 'Catálogo Móvil',
    metric: '0.6s carga',
  },
  velocidad: {
    badge: 'SSL y rendimiento optimizado',
    headline:
      'Infraestructura rápida, segura y lista para crecer con tu empresa',
    subline:
      'Certificado SSL activo, tiempos mínimos de carga y acompañamiento técnico continuo.',
    mobileStatus: 'SSL Activo',
    metric: '100% HTTPS',
  },
}

export function CommercialPreviewMockup({
  activeMode = 'comercial',
}: CommercialPreviewMockupProps) {
  const current = modeContent[activeMode]

  return (
    <div className="relative mx-auto w-full max-w-[560px] pb-12 sm:pb-10 lg:ml-auto lg:mr-0">
      {/* Ambient Animated Celeste Glow */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute -inset-4 bg-gradient-to-tr from-[#38bdf8]/22 via-[#0284c7]/14 to-transparent blur-2xl"
      />

      {/* Desktop Browser Frame */}
      <div className="animate-float-subtle relative overflow-hidden rounded-xl border border-slate-700/80 bg-[#0f172a] shadow-2xl shadow-slate-900/35">
        {/* Subtle Animated Celeste Progress Bar */}
        <div
          aria-hidden="true"
          className="relative h-0.5 w-full overflow-hidden bg-slate-800"
        >
          <div className="animate-slide-progress h-full w-2/5 bg-gradient-to-r from-transparent via-[#38bdf8] to-sky-300" />
        </div>

        {/* Browser Top Bar */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-400/15 bg-[#0c1425] px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#38bdf8]/80" />
          </div>

          <div className="flex items-center gap-1.5 border border-slate-400/15 bg-[#090f1d] px-3 py-1 text-[11px] font-medium text-slate-300">
            <Lock className="h-3 w-3 shrink-0 text-[#38bdf8]" />
            <span className="truncate">tunegocio.codigosimple.dev</span>
          </div>

          <div className="hidden items-center gap-1 text-[11px] font-semibold text-[#38bdf8] sm:flex">
            <Gauge className="h-3.5 w-3.5" />
            <span>{current.metric}</span>
          </div>
        </div>

        {/* Browser Content: Commercial Site Preview */}
        <div className="space-y-4 bg-gradient-to-b from-[#0c1425] to-[#0f172a] p-5">
          {/* Mock Mini Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 bg-[#0284c7]" />
              <div className="space-y-1">
                <div className="h-2 w-24 rounded-full bg-slate-200/85" />
                <div className="h-1.5 w-14 rounded-full bg-slate-500/70" />
              </div>
            </div>
            <div className="hidden items-center gap-3 sm:flex">
              <span className="h-1.5 w-10 rounded-full bg-slate-500/70" />
              <span className="h-1.5 w-12 rounded-full bg-slate-500/70" />
              <span className="bg-[#10b981] px-2.5 py-1 text-[10px] font-bold text-slate-950">
                WhatsApp
              </span>
            </div>
          </div>

          {/* Mock Hero Banner */}
          <div className="border border-slate-400/15 bg-[#090f1d]/80 p-4 transition-all duration-300">
            <div className="inline-flex items-center gap-1.5 bg-[#38bdf8]/12 px-2.5 py-0.5 text-[10px] font-semibold text-[#38bdf8]">
              <Sparkles className="h-2.5 w-2.5" />
              {current.badge}
            </div>
            <p className="mt-2.5 text-sm font-bold leading-snug text-white sm:text-base">
              {current.headline}
            </p>
            <p className="mt-1 text-xs text-slate-400">{current.subline}</p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 bg-[#10b981] px-3 py-1.5 text-[11px] font-bold text-slate-950">
                <MessageCircle className="h-3 w-3" />
                Consultar por WhatsApp
              </span>
              <span className="inline-flex items-center gap-1 border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-2.5 py-1.5 text-[11px] font-semibold text-[#38bdf8]">
                <MapPin className="h-3 w-3" />
                Ver ubicación
              </span>
            </div>
          </div>

          {/* Mock Catalog Grid */}
          <div className="grid grid-cols-2 gap-3 sm:pr-24">
            <div
              className={`border p-3 transition-all duration-300 ${
                activeMode === 'catalogo'
                  ? 'border-[#38bdf8]/55 bg-[#090f1d]'
                  : 'border-slate-400/15 bg-[#090f1d]/65'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="bg-[#38bdf8]/15 px-2 py-0.5 text-[10px] font-semibold text-[#38bdf8]">
                  Servicio 01
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#38bdf8]" />
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-2 w-4/5 rounded-full bg-slate-300/80" />
                <div className="h-1.5 w-3/5 rounded-full bg-slate-500/70" />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-400/10 pt-2 text-[10px] font-medium text-[#38bdf8]">
                <span>Disponible</span>
                <span>Consultar</span>
              </div>
            </div>

            <div
              className={`border p-3 transition-all duration-300 ${
                activeMode === 'velocidad'
                  ? 'border-[#38bdf8]/55 bg-[#090f1d]'
                  : 'border-slate-400/15 bg-[#090f1d]/65'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="bg-[#38bdf8]/15 px-2 py-0.5 text-[10px] font-semibold text-[#38bdf8]">
                  Catálogo 02
                </span>
                <CheckCircle2 className="h-3.5 w-3.5 text-[#38bdf8]" />
              </div>
              <div className="mt-2.5 space-y-1.5">
                <div className="h-2 w-3/4 rounded-full bg-slate-300/80" />
                <div className="h-1.5 w-1/2 rounded-full bg-slate-500/70" />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-400/10 pt-2 text-[10px] font-medium text-[#38bdf8]">
                <span>Destacado</span>
                <span>Ver detalle</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Floating Mobile Device Preview */}
      <div className="animate-float-slow absolute -bottom-2 right-2 w-[184px] overflow-hidden rounded-2xl border border-slate-600/80 bg-[#090f1d] p-2 shadow-2xl shadow-slate-900/50 sm:right-4 sm:w-[202px]">
        {/* Phone Notch */}
        <div
          className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-slate-700"
          aria-hidden="true"
        />

        <div className="space-y-2.5 rounded-xl border border-slate-400/15 bg-[#0f172a] p-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#38bdf8]">
              <Smartphone className="h-3 w-3" />
              {current.mobileStatus}
            </span>
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38bdf8] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]" />
            </span>
          </div>

          <div className="space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-white/85" />
            <div className="h-1.5 w-3/5 rounded-full bg-slate-400/60" />
          </div>

          <div className="border border-slate-400/15 bg-[#090f1d]/80 p-2">
            <div className="h-1.5 w-14 rounded-full bg-[#38bdf8]/75" />
            <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-500/50" />
            <div className="mt-1 h-1.5 w-2/3 rounded-full bg-slate-500/40" />
          </div>

          <div className="flex items-center justify-center gap-1.5 bg-[#10b981] px-2.5 py-2 text-[10px] font-bold text-slate-950 shadow-md shadow-emerald-500/20">
            <MessageCircle className="h-3 w-3" strokeWidth={2.4} />
            <span>Escribir ahora</span>
          </div>
        </div>
      </div>
    </div>
  )
}
