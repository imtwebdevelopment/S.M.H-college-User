import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CAMPUS_SPOTLIGHTS } from '../data/siteData'
import { EditorialMedia } from './EditorialMedia'

/** Interactive tabbed 3D crossfade campus & lab spotlight */
export function CampusSpotlight() {
  const [activeId, setActiveId] = useState(CAMPUS_SPOTLIGHTS[0].id)
  const current =
    CAMPUS_SPOTLIGHTS.find((item) => item.id === activeId) ?? CAMPUS_SPOTLIGHTS[0]

  return (
    <div className="rounded-2xl sm:rounded-3xl bg-deep-teal p-5 sm:p-7 md:p-10 text-white shadow-elevated overflow-hidden">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <span className="mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
          <h2 className="font-serif text-[24px] sm:text-[28px] md:text-[34px] text-white font-normal">
            Inside our learning spaces
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-mint/80 max-w-xl">
            Switch between labs and study areas to preview how theory meets clinical practice.
          </p>
        </div>
      </div>

      {/* Responsive wrapped tabs — zero horizontal scrollbar on mobile */}
      <div
        role="tablist"
        aria-label="Campus learning spaces"
        className="mt-5 flex flex-wrap gap-2"
      >
        {CAMPUS_SPOTLIGHTS.map((item) => {
          const active = item.id === activeId
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(item.id)}
              className={`rounded-full px-3.5 sm:px-4 py-2 font-ui text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-amber text-deep-teal shadow-sm'
                  : 'border border-white/20 bg-white/5 text-mint/90 hover:bg-white/15'
              }`}
            >
              {item.tab}
            </button>
          )
        })}
      </div>

      {/* Animated 3D content stage */}
      <div className="mt-6 sm:mt-7 overflow-hidden" style={{ perspective: '1200px' }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, rotateY: 6, x: 18 }}
            animate={{ opacity: 1, rotateY: 0, x: 0 }}
            exit={{ opacity: 0, rotateY: -6, x: -18 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center"
          >
            <div className="lg:col-span-6">
              <EditorialMedia
                variant={current.mediaKey}
                caption={current.title}
                accentHex={current.accentHex}
                aspect="aspect-[4/3]"
                className="border-white/15 shadow-2xl"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span
                className="inline-flex rounded-full px-3 py-1 font-ui text-xs font-semibold text-white"
                style={{ backgroundColor: current.accentHex }}
              >
                {current.tab}
              </span>
              <h3 className="font-serif text-[26px] md:text-[30px] text-white leading-snug">
                {current.title}
              </h3>
              <p className="text-[16px] leading-relaxed text-mint/88">{current.summary}</p>
              <ul className="space-y-3">
                {current.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-[15px] text-mint/95">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link to={current.ctaTo} className="btn-primary px-6">
                  {current.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
