import { siteConfig } from '@/data/siteConfig'

export function buildWhatsAppUrl(message?: string): string {
  const text = (message ?? siteConfig.contact.defaultMessage).trim()
  if (!text) {
    return siteConfig.contact.whatsappBaseUrl
  }
  return `${siteConfig.contact.whatsappBaseUrl}?text=${encodeURIComponent(text)}`
}
