import { ChevronDown } from 'lucide-react'
import type { FaqItem } from '@/types/site'

interface FaqAccordionItemProps {
  item: FaqItem
  isOpen: boolean
  onToggle: () => void
}

export function FaqAccordionItem({
  item,
  isOpen,
  onToggle,
}: FaqAccordionItemProps) {
  const contentId = `faq-panel-${item.id}`
  const buttonId = `faq-trigger-${item.id}`

  return (
    <div
      className={`overflow-hidden border bg-white transition-colors ${
        isOpen ? 'border-[#0284c7]' : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={contentId}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0284c7]"
        >
          <span className="text-base font-bold text-slate-950 sm:text-lg">
            {item.question}
          </span>
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-200 ${
              isOpen
                ? 'rotate-180 border-[#0284c7] bg-[#0284c7] text-white'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
            aria-hidden="true"
          >
            <ChevronDown className="h-4.5 w-4.5" />
          </span>
        </button>
      </h3>

      <div
        id={contentId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-all duration-200 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="border-t border-slate-200 px-6 pb-6 pt-4 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  )
}
