import { Code2 } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'

interface BrandLogoProps {
  size?: 'sm' | 'md'
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const boxSize = size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-[18px] w-[18px]'
  const textSize = size === 'sm' ? 'text-base' : 'text-[17px]'

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${boxSize} inline-flex items-center justify-center bg-[#0284c7] text-white shadow-sm shadow-sky-500/25`}
        aria-hidden="true"
      >
        <Code2 className={iconSize} strokeWidth={2.4} />
      </span>
      <span className={`${textSize} font-bold tracking-tight text-white`}>
        codigosimple<span className="text-[#38bdf8]">.dev</span>
      </span>
      <span className="sr-only">{siteConfig.brand.displayName}</span>
    </span>
  )
}
