import { ArrowUpRight } from 'lucide-react'
import { BrandLogo } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'

export function Footer() {
  return (
    <footer className="border-t border-slate-400/15 bg-[#070c17]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2.5">
            <BrandLogo size="sm" />
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Estudio de desarrollo web y software a medida para negocios en
              Bolivia y clientes remotos.
            </p>
          </div>

          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Navegación de pie de página"
          >
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-400 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-400/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.displayName}.
            Todos los derechos reservados.
          </p>

          <a
            href={siteConfig.brand.technicalProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-[#38bdf8]"
          >
            <span>Perfil técnico: {siteConfig.brand.technicalProfileLabel}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
