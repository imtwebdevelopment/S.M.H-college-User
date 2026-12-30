import { ArrowUp, MessageCircle, Phone } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { SITE } from '../data/siteData'

/** Desktop floating admissions dock: WhatsApp, direct Call, and smooth Scroll-to-Top */
export function FloatingDock() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      aria-label="Quick contact actions"
      className="no-print fixed bottom-6 right-5 z-40 hidden md:flex flex-col items-end gap-2.5"
    >
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-deep-teal shadow-md transition-colors hover:bg-mint"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={SITE.phoneHref}
        title={`Call ${SITE.primaryPhone}`}
        aria-label={`Call admissions at ${SITE.primaryPhone}`}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-deep-teal text-white shadow-lg transition-transform hover:scale-105 hover:bg-teal"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>

      <a
        href={SITE.whatsappHref}
        target="_blank"
        rel="noreferrer"
        title="Chat on WhatsApp"
        aria-label="Chat with SMH admissions on WhatsApp"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E7E53] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#196B46]"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  )
}
