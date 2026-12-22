import { ArrowRight, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { buildWhatsAppUrl } from '@/utils/whatsapp'

export function FinalCtaSection() {
  const { finalCta, contact } = siteConfig
  const whatsappUrl = buildWhatsAppUrl(contact.finalCtaMessage)

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden border border-slate-400/25 bg-gradient-to-br from-[#0f172a] via-[#0c1425] to-[#0f172a] px-6 py-14 text-center shadow-2xl shadow-black/40 sm:px-12 sm:py-16 lg:px-16">
          {/* Subtle Celeste Ambient Accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-[#38bdf8]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-[#0284c7]/16 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3.5 py-1 text-xs font-bold tracking-[0.14em] text-[#38bdf8] uppercase">
              <span className="h-1.5 w-1.5 bg-[#38bdf8]" aria-hidden="true" />
              {finalCta.eyebrow}
            </div>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:leading-[1.15]">
              {finalCta.title}
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {finalCta.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-wrap items-center justify-center gap-3 bg-[#10b981] px-8 py-4 text-base font-extrabold text-slate-950 shadow-xl shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-[#34d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399] sm:text-lg"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={2.3} />
                <span>{finalCta.buttonLabel}</span>
                <span className="bg-slate-950/15 px-2.5 py-0.5 font-mono text-sm font-bold">
                  {contact.whatsappNumberDisplay}
                </span>
                <ArrowRight className="h-4.5 w-4.5" />
              </a>

              <p className="text-xs font-medium text-slate-400">
                Respuesta directa · Cotización personalizada sin compromiso
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
