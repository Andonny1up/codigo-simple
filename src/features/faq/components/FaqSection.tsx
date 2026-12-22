import { useState } from 'react'
import { SectionHeader } from '@/components/ui'
import { siteConfig } from '@/data/siteConfig'
import { FaqAccordionItem } from './FaqAccordionItem'

export function FaqSection() {
  const { faq } = siteConfig
  const [openId, setOpenId] = useState<string | null>(faq.items[0]?.id ?? null)

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id))
  }

  return (
    <section
      id="faq"
      className="bg-editorial-grid-light scroll-mt-24 border-y border-slate-200 bg-white py-20 text-slate-900 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={faq.eyebrow}
          title={faq.title}
          subtitle={faq.subtitle}
          align="center"
          theme="light"
        />

        <div className="mt-12 space-y-3.5">
          {faq.items.map((item) => (
            <FaqAccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
