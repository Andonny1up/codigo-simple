interface SectionHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  theme?: 'dark' | 'light'
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'dark',
}: SectionHeaderProps) {
  const isCentered = align === 'center'
  const isLight = theme === 'light'

  return (
    <div className={isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`inline-flex items-center gap-2 border px-3 py-1 text-xs font-bold tracking-[0.14em] uppercase ${
          isCentered ? 'justify-center' : ''
        } ${
          isLight
            ? 'border-[#0284c7]/25 bg-[#0284c7]/8 text-[#0284c7]'
            : 'border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#38bdf8]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 ${isLight ? 'bg-[#0284c7]' : 'bg-[#38bdf8]'}`}
          aria-hidden="true"
        />
        {eyebrow}
      </div>

      <h2
        className={`mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:leading-[1.14] ${
          isLight ? 'text-slate-950' : 'text-white'
        }`}
      >
        {title}
      </h2>

      {subtitle ? (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            isLight ? 'text-slate-600' : 'text-slate-300/90'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  )
}
