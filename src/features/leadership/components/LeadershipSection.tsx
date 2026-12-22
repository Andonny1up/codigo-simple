import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'

export function LeadershipSection() {
  const { leadership } = siteConfig

  return (
    <section
      id="direccion"
      className="scroll-mt-24 border-b border-slate-400/15 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="surface-card relative overflow-hidden p-6 sm:p-8">
          {/* Subtle Top Celeste Accent Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#38bdf8]/70"
          />

          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
            {/* Square Founder Portrait */}
            <div className="relative shrink-0">
              <div className="border border-[#38bdf8]/40 bg-[#090f1d] p-1">
                <img
                  src={leadership.photoUrl}
                  alt={`${leadership.name} — ${leadership.role}`}
                  loading="lazy"
                  width={144}
                  height={144}
                  className="block h-28 w-28 object-cover sm:h-36 sm:w-36"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 bg-[#38bdf8]"
              />
            </div>

            {/* Compact Corporate Bio */}
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-2.5 py-0.5 text-[11px] font-bold tracking-[0.14em] text-[#38bdf8] uppercase">
                <span className="h-1.5 w-1.5 bg-[#38bdf8]" aria-hidden="true" />
                {leadership.eyebrow}
              </div>

              <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-3">
                <h2 className="text-2xl font-extrabold tracking-tight text-white">
                  {leadership.name}
                </h2>
                <span className="text-sm font-semibold text-[#38bdf8]">
                  {leadership.role}
                </span>
              </div>

              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-300/90 sm:text-[15px]">
                {leadership.bio}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={leadership.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 border border-[#38bdf8]/45 bg-[#38bdf8]/10 px-3.5 py-1.5 text-xs font-bold text-[#38bdf8] transition-colors hover:bg-[#38bdf8] hover:text-slate-950"
                >
                  <span>{leadership.profileLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={leadership.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 transition-colors hover:text-white"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
