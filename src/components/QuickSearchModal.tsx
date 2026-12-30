import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, BookOpen, Building2, FileText, HelpCircle, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { COLLEGES, COURSES, FAQS } from '../data/siteData'

interface SearchResult {
  id: string
  category: 'Course' | 'College' | 'FAQ' | 'Page'
  title: string
  subtitle: string
  to: string
}

const STATIC_PAGES: SearchResult[] = [
  { id: 'p-home', category: 'Page', title: 'Home', subtitle: 'SMH Group of Institutions overview', to: '/' },
  { id: 'p-about', category: 'Page', title: 'About us', subtitle: 'Sugnana Education Trust, vision & mission', to: '/about' },
  { id: 'p-adm', category: 'Page', title: 'Admissions', subtitle: '5 steps, checklist, intakes & dates', to: '/admissions' },
  { id: 'p-campus', category: 'Page', title: 'Campus life', subtitle: 'Skill labs, library, hostel & safety', to: '/campus-life' },
  { id: 'p-news', category: 'Page', title: 'News and events', subtitle: 'Notices and announcements', to: '/news' },
  { id: 'p-contact', category: 'Page', title: 'Contact admissions', subtitle: '+91 63600 83983 · smhcollege18@gmail.com', to: '/contact' },
  { id: 'p-apply', category: 'Page', title: 'Apply online', subtitle: 'Log in or register to submit application', to: '/apply' },
  { id: 'p-login', category: 'Page', title: 'Applicant login', subtitle: 'Sign in to track status & receipts', to: '/login' },
  { id: 'p-ragging', category: 'Page', title: 'Anti-ragging policy', subtitle: 'Safety rules and reporting contact', to: '/anti-ragging' },
]

export function QuickSearchModal({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const allItems = useMemo<SearchResult[]>(() => {
    const courses: SearchResult[] = COURSES.map((c) => ({
      id: `c-${c.code}`,
      category: 'Course',
      title: `${c.code} — ${c.name}`,
      subtitle: `${c.duration} · ${c.seats}`,
      to: `/colleges/${c.collegeSlug}`,
    }))
    const colleges: SearchResult[] = COLLEGES.map((c) => ({
      id: `col-${c.slug}`,
      category: 'College',
      title: c.name,
      subtitle: `${c.courseCodes.join(', ')} · ${c.affiliation}`,
      to: `/colleges/${c.slug}`,
    }))
    const faqs: SearchResult[] = FAQS.map((f, idx) => ({
      id: `faq-${idx}`,
      category: 'FAQ',
      title: f.q,
      subtitle: f.a,
      to: '/faqs',
    }))
    return [...courses, ...colleges, ...STATIC_PAGES, ...faqs]
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems.slice(0, 8)
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 10)
  }, [query, allItems])

  useEffect(() => {
    if (!open) return
    window.setTimeout(() => inputRef.current?.focus(), 40)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const handleSelect = (to: string) => {
    onClose()
    setQuery('')
    navigate(to)
  }

  const getIcon = (cat: SearchResult['category']) => {
    if (cat === 'Course') return BookOpen
    if (cat === 'College') return Building2
    if (cat === 'FAQ') return HelpCircle
    return FileText
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Search SMH Group of Institutions"
          className="no-print fixed inset-0 z-[70] flex items-start justify-center bg-deep-teal/65 px-4 pt-[10vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 py-3">
              <Search className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses (BPT, GNM), subjects, FAQs or pages..."
                className="flex-1 bg-transparent py-1 text-[16px] text-deep-teal placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-mint-soft hover:text-deep-teal"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto no-scrollbar p-2">
              {results.length === 0 ? (
                <p className="px-4 py-8 text-center text-sm text-muted">
                  No results found for &ldquo;{query}&rdquo;. Try searching BPT, Nursing, fees or
                  contact.
                </p>
              ) : (
                <ul className="space-y-1">
                  {results.map((item) => {
                    const Icon = getIcon(item.category)
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item.to)}
                          className="group flex w-full items-start gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors hover:bg-mint-soft cursor-pointer"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-mint text-teal">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="truncate font-ui text-sm font-semibold text-deep-teal">
                                {item.title}
                              </span>
                              <span className="shrink-0 rounded bg-off-white px-1.5 py-0.5 font-ui text-[10px] font-medium text-muted">
                                {item.category}
                              </span>
                            </div>
                            <p className="truncate text-xs text-muted">{item.subtitle}</p>
                          </div>
                          <ArrowRight
                            className="mt-2 h-4 w-4 shrink-0 text-teal opacity-0 transition-opacity group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

            <div className="hidden sm:flex items-center justify-between border-t border-line bg-off-white px-4 py-2 text-[11px] font-ui text-muted">
              <span>Press Esc to close</span>
              <span>Tip: Ctrl + K opens search anywhere</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
