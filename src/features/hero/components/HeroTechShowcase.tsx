export function HeroTechShowcase() {
  return (
    <div
      className="relative mx-auto w-full max-w-[580px] select-none py-6 sm:py-8 lg:ml-auto lg:mr-0"
      aria-hidden="true"
    >
      {/* Soft Transparent Celeste Ambient Glows (no rectangular container background) */}
      <div className="animate-pulse-glow pointer-events-none absolute left-8 top-10 h-60 w-60 rounded-full bg-[#38bdf8]/16 blur-3xl" />
      <div className="animate-pulse-glow pointer-events-none absolute bottom-6 right-4 h-64 w-64 rounded-full bg-[#0284c7]/18 blur-3xl" />

      {/* Responsive Composition Stage */}
      <div className="relative mx-auto h-[350px] w-full sm:h-[410px]">
        {/* Top-Right Micro Floating Card */}
        <div className="animate-float-slow absolute right-2 top-1 z-10 w-[112px] rounded-lg border border-slate-400/20 bg-[#0f172a]/70 p-3 shadow-xl shadow-black/40 backdrop-blur-md sm:right-4 sm:w-[132px]">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-8 rounded-full bg-[#38bdf8]/75" />
              <span className="h-1.5 w-5 rounded-full bg-slate-500/60" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-4 rounded-full bg-sky-300/75" />
              <span className="h-1.5 w-11 rounded-full bg-slate-500/50" />
            </div>
            <div className="h-1.5 w-12 rounded-full bg-slate-600/60" />
          </div>
        </div>

        {/* 1. Main Code Editor Window (Back Center-Left) */}
        <div className="animate-float-subtle absolute left-4 top-2 z-10 w-[72%] overflow-hidden rounded-xl border border-slate-400/25 bg-[#0f172a]/78 shadow-2xl shadow-black/55 backdrop-blur-md sm:left-6 sm:w-[68%]">
          {/* Window Chrome */}
          <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-[#0c1425]/80 px-3.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-slate-500/70" />
            <span className="h-2 w-2 rounded-full bg-slate-500/70" />
            <span className="h-2 w-2 rounded-full bg-[#38bdf8]/80" />
          </div>

          {/* Code Lines Grid */}
          <div className="flex gap-3 p-4 sm:p-5">
            {/* Line Numbers Gutter */}
            <div className="flex flex-col gap-2.5 border-r border-slate-400/10 pr-3">
              {Array.from({ length: 10 }).map((_, index) => (
                <span
                  key={index}
                  className="h-1.5 w-2.5 rounded-full bg-slate-600/60"
                />
              ))}
            </div>

            {/* Syntax Colored Abstract Code (Celeste & Slate Monochrome) */}
            <div className="flex-1 space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-10 rounded-full bg-[#38bdf8]/90" />
                <span className="h-1.5 w-16 rounded-full bg-slate-400/65" />
                <span className="h-1.5 w-8 rounded-full bg-sky-300/75" />
              </div>
              <div className="flex items-center gap-2 pl-3">
                <span className="h-1.5 w-14 rounded-full bg-slate-400/55" />
                <span className="h-1.5 w-12 rounded-full bg-[#38bdf8]/80" />
                <span className="h-1.5 w-10 rounded-full bg-slate-300/60" />
              </div>
              <div className="flex items-center gap-2 pl-6">
                <span className="h-1.5 w-12 rounded-full bg-sky-300/80" />
                <span className="h-1.5 w-20 rounded-full bg-slate-300/60" />
              </div>
              <div className="flex items-center gap-2 pl-6">
                <span className="h-1.5 w-8 rounded-full bg-[#38bdf8]/85" />
                <span className="h-1.5 w-14 rounded-full bg-slate-500/70" />
                <span className="h-1.5 w-12 rounded-full bg-sky-300/70" />
              </div>
              <div className="flex items-center gap-2 pl-3">
                <span className="h-1.5 w-16 rounded-full bg-slate-300/55" />
                <span className="h-1.5 w-10 rounded-full bg-[#38bdf8]/80" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-10 rounded-full bg-slate-500/65" />
                <span className="h-1.5 w-24 rounded-full bg-[#38bdf8]/75" />
              </div>
              <div className="flex items-center gap-2 pl-4">
                <span className="h-1.5 w-14 rounded-full bg-sky-300/75" />
                <span className="h-1.5 w-12 rounded-full bg-slate-400/60" />
                <span className="h-1.5 w-8 rounded-full bg-slate-300/65" />
              </div>
              <div className="flex items-center gap-2 pl-4">
                <span className="h-1.5 w-18 rounded-full bg-slate-500/60" />
                <span className="h-1.5 w-12 rounded-full bg-[#38bdf8]/75" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-12 rounded-full bg-sky-300/70" />
                <span className="h-1.5 w-10 rounded-full bg-slate-400/55" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-8 rounded-full bg-slate-600/70" />
              </div>
            </div>
          </div>
        </div>

        {/* 2. Analytics & Growth Chart Window (Front Right) */}
        <div className="animate-float-slow absolute right-0 top-[76px] z-20 w-[58%] overflow-hidden rounded-xl border border-slate-300/25 bg-[#0f172a]/85 shadow-2xl shadow-black/65 backdrop-blur-lg sm:top-[84px] sm:w-[55%]">
          <div className="flex items-center justify-between border-b border-slate-400/15 bg-[#0c1425]/85 px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-slate-500/70" />
              <span className="h-2 w-2 rounded-full bg-slate-500/70" />
              <span className="h-2 w-2 rounded-full bg-[#38bdf8]/80" />
            </div>
            <span className="h-1.5 w-12 rounded-full bg-slate-500/60" />
          </div>

          <div className="p-3.5 sm:p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="space-y-1.5">
                <span className="block h-1.5 w-16 rounded-full bg-slate-300/70" />
                <span className="block h-1.5 w-10 rounded-full bg-slate-500/60" />
              </div>
              <span className="h-5 w-12 border border-slate-400/20 bg-[#090f1d]/70" />
            </div>

            <svg
              viewBox="0 0 240 104"
              className="h-24 w-full overflow-visible sm:h-28"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="hero-chart-line"
                  x1="0"
                  y1="88"
                  x2="232"
                  y2="16"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#0284c7" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
                <linearGradient
                  id="hero-chart-fill"
                  x1="120"
                  y1="16"
                  x2="120"
                  y2="100"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Subtle Horizontal Grid */}
              <line x1="6" y1="22" x2="234" y2="22" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
              <line x1="6" y1="50" x2="234" y2="50" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
              <line x1="6" y1="78" x2="234" y2="78" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />

              {/* Area Fill */}
              <path
                d="M10 86 C 42 78, 56 64, 82 58 C 108 52, 118 36, 146 42 C 174 48, 198 34, 228 18 L 228 96 L 10 96 Z"
                fill="url(#hero-chart-fill)"
              />

              {/* Curve Line */}
              <path
                d="M10 86 C 42 78, 56 64, 82 58 C 108 52, 118 36, 146 42 C 174 48, 198 34, 228 18"
                stroke="url(#hero-chart-line)"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {/* Glowing Nodes */}
              <circle cx="82" cy="58" r="6" fill="#38bdf8" fillOpacity="0.22" />
              <circle cx="82" cy="58" r="3.2" fill="#38bdf8" />

              <circle cx="146" cy="42" r="6.5" fill="#38bdf8" fillOpacity="0.24" />
              <circle cx="146" cy="42" r="3.4" fill="#7dd3fc" />

              <circle cx="228" cy="18" r="7" fill="#38bdf8" fillOpacity="0.32" />
              <circle cx="228" cy="18" r="3.8" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
            </svg>
          </div>
        </div>

        {/* 3. Architecture / Workflow Diagram Window (Front Bottom Center) */}
        <div className="animate-float-subtle absolute bottom-2 left-[14%] z-30 w-[56%] overflow-hidden rounded-xl border border-slate-300/25 bg-[#0f172a]/88 shadow-2xl shadow-black/70 backdrop-blur-lg sm:left-[18%] sm:w-[50%]">
          <div className="flex items-center gap-1.5 border-b border-slate-400/15 bg-[#0c1425]/85 px-3.5 py-2">
            <span className="h-2 w-2 rounded-full bg-slate-500/70" />
            <span className="h-2 w-2 rounded-full bg-slate-500/70" />
            <span className="h-2 w-2 rounded-full bg-[#38bdf8]/80" />
          </div>

          <div className="p-3.5 sm:p-4">
            <svg viewBox="0 0 240 112" className="h-24 w-full sm:h-28" fill="none">
              {/* Connectors */}
              <path
                d="M124 34 L124 50"
                stroke="#38bdf8"
                strokeOpacity="0.7"
                strokeWidth="1.6"
              />
              <path
                d="M96 66 L54 66 L54 78"
                stroke="#38bdf8"
                strokeOpacity="0.75"
                strokeWidth="1.6"
              />
              <path
                d="M152 66 L192 66 L192 78"
                stroke="#7dd3fc"
                strokeOpacity="0.8"
                strokeWidth="1.6"
              />
              <path
                d="M54 96 L54 102 L124 102 L124 84"
                stroke="rgba(148,163,184,0.35)"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />

              {/* Top Node */}
              <rect
                x="90"
                y="8"
                width="68"
                height="26"
                rx="4"
                fill="rgba(15, 23, 42, 0.9)"
                stroke="rgba(148, 163, 184, 0.35)"
                strokeWidth="1.5"
              />
              <rect x="104" y="19" width="40" height="4" rx="2" fill="#94a3b8" fillOpacity="0.65" />

              {/* Center Decision Diamond */}
              <path
                d="M124 48 L152 66 L124 84 L96 66 Z"
                fill="rgba(56, 189, 248, 0.14)"
                stroke="#38bdf8"
                strokeWidth="1.6"
              />
              <circle cx="124" cy="66" r="3" fill="#38bdf8" />

              {/* Bottom Left Celeste Node */}
              <rect
                x="20"
                y="78"
                width="68"
                height="24"
                rx="4"
                fill="rgba(56, 189, 248, 0.14)"
                stroke="#38bdf8"
                strokeWidth="1.6"
              />
              <rect x="34" y="88" width="40" height="4" rx="2" fill="#38bdf8" fillOpacity="0.9" />

              {/* Bottom Right Light Sky Node */}
              <rect
                x="156"
                y="78"
                width="68"
                height="24"
                rx="4"
                fill="rgba(125, 211, 252, 0.14)"
                stroke="#7dd3fc"
                strokeWidth="1.6"
              />
              <rect x="170" y="88" width="40" height="4" rx="2" fill="#7dd3fc" fillOpacity="0.9" />
            </svg>
          </div>
        </div>

        {/* 4. Bottom-Left Micro Floating Code Pill */}
        <div className="animate-float-slow absolute bottom-12 left-0 z-20 hidden w-[92px] rounded-lg border border-slate-400/20 bg-[#0f172a]/75 p-3 shadow-xl shadow-black/45 backdrop-blur-md sm:block">
          <div className="space-y-2">
            <div className="h-1.5 w-10 rounded-full bg-[#38bdf8]/80" />
            <div className="h-1.5 w-14 rounded-full bg-slate-400/55" />
            <div className="h-1.5 w-8 rounded-full bg-sky-300/75" />
            <div className="h-1.5 w-12 rounded-full bg-slate-500/50" />
          </div>
        </div>

        {/* 5. Bottom-Right Micro Floating Status Pill */}
        <div className="animate-float-slow absolute bottom-6 right-1 z-20 w-[112px] rounded-lg border border-slate-400/20 bg-[#0f172a]/75 p-3 shadow-xl shadow-black/45 backdrop-blur-md sm:right-3 sm:w-[126px]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 bg-[#38bdf8]" />
            <span className="h-1.5 flex-1 rounded-full bg-slate-300/65" />
          </div>
          <div className="mt-2.5 h-1.5 w-4/5 rounded-full bg-[#38bdf8]/60" />
          <div className="mt-1.5 h-1.5 w-3/5 rounded-full bg-slate-500/50" />
        </div>
      </div>
    </div>
  )
}
