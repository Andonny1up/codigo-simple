import { MessageCircle } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { buildWhatsAppUrl } from '@/utils/whatsapp'

export function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(siteConfig.contact.floatingMessage)

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp al ${siteConfig.contact.whatsappNumberDisplay}`}
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 border border-[#10b981] bg-[#10b981] px-4 py-3 text-sm font-bold text-slate-950 shadow-xl shadow-black/35 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34d399] sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4.5 w-4.5" strokeWidth={2.3} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  )
}
