import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface FaqItem {
  q: string
  a: string
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="divide-y divide-line rounded-xl border border-line bg-white">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const panelId = `faq-panel-${idx}`
        const btnId = `faq-btn-${idx}`

        return (
          <div key={item.q}>
            <button
              id={btnId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-ui text-[15px] font-medium text-deep-teal transition-colors hover:bg-mint-soft"
            >
              <span>{item.q}</span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-teal transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="animate-fade-in px-5 pb-4 text-[16px] text-muted leading-relaxed"
              >
                {item.a}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
