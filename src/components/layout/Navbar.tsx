import { Menu, MessageCircle, X } from 'lucide-react'
import { useState } from 'react'
import { BrandLogo } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'
import { buildWhatsAppUrl } from '@/utils/whatsapp'

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const whatsappUrl = buildWhatsAppUrl(siteConfig.contact.defaultMessage)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-400/15 bg-[#090f1d]/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
          aria-label="Inicio de CodigoSimple.dev"
        >
          <BrandLogo />
        </a>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Navegación principal"
        >
          {siteConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center md:flex">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#10b981] px-4 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-colors hover:bg-[#34d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
            Cotizar por WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#38bdf8]/35 bg-[#0f172a] text-[#38bdf8] transition-colors hover:border-[#38bdf8] hover:text-white md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {mobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-slate-400/15 bg-[#0c1425]/98 px-4 pb-6 pt-4 backdrop-blur-xl md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
            {siteConfig.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-base font-medium text-slate-200 transition-colors hover:bg-slate-800/70 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-400/15 pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 bg-[#10b981] px-4 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-[#34d399]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.2} />
              Cotizar por WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  )
}
