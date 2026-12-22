import { ArrowRight, Check, MessageCircle } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { buildWhatsAppUrl } from '@/utils/whatsapp'
import { HeroTechShowcase } from './HeroTechShowcase'

export function HeroSection() {
  const { hero } = siteConfig
  const whatsappUrl = buildWhatsAppUrl(siteConfig.contact.defaultMessage)

  return (
    <section className="relative overflow-hidden border-b border-slate-400/15 bg-gradient-to-b from-[#0c1425] via-[#0c1425]/85 to-transparent">
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 border border-[#38bdf8]/35 bg-[#0f172a]/90 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-slate-200 uppercase">
              <span
                className="h-2 w-2 bg-[#38bdf8]"
                aria-hidden="true"
              />
              {hero.badge}
            </div>

            <h1 className="mt-6">
              <span className="block text-sm font-bold tracking-[0.2em] text-slate-300 uppercase sm:text-base lg:text-lg">
                {hero.titleLead}
              </span>
              <span className="mt-2.5 block text-4xl font-extrabold tracking-tight text-white uppercase sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
                {hero.titlePrefix}
                <span className="text-[#38bdf8]">{hero.titleHighlight}</span>
              </span>
            </h1>

            {/* Clean Solid Celeste Accent Line */}
            <div
              aria-hidden="true"
              className="mt-6 h-[3px] w-44 bg-[#38bdf8] sm:w-56"
            />

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {hero.subtitle}
            </p>

            {/* Square CTAs: Green exclusively for WhatsApp, Solid/Border Celeste for Secondary */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#10b981] px-6 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-[#34d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399] sm:text-base"
              >
                <MessageCircle className="h-4.5 w-4.5" strokeWidth={2.3} />
                {hero.primaryCta}
              </a>

              <a
                href={hero.secondaryCtaHref}
                className="inline-flex items-center justify-center gap-2 border border-[#38bdf8] bg-[#38bdf8]/12 px-6 py-3.5 text-sm font-bold text-[#38bdf8] transition-all hover:bg-[#38bdf8] hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8] sm:text-base"
              >
                {hero.secondaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            {/* Trust indicators */}
            <ul className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-slate-400/15 pt-6 text-xs font-medium text-slate-300 sm:text-sm">
              {hero.trustPoints.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <span className="inline-flex h-4.5 w-4.5 items-center justify-center bg-[#38bdf8]/15 text-[#38bdf8]">
                    <Check className="h-3 w-3" strokeWidth={2.7} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Transparent Floating Tech Showcase */}
          <div className="lg:col-span-6">
            <HeroTechShowcase />
          </div>
        </div>
      </div>
    </section>
  )
}
