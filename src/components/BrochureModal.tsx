import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { COLLEGES, COURSES, SITE, type CollegeItem } from '../data/siteData'
import { Logo } from './Logo'
import { Printer, X } from './Icons'

/** Printable digital brochure sheet for either one college or the entire SMH group */
export function BrochureModal({
  open,
  onClose,
  college,
}: {
  open: boolean
  onClose: () => void
  college?: CollegeItem
}) {
  const collegesToShow = college ? [college] : COLLEGES

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brochure-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-deep-teal/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            onClick={(e) => e.stopPropagation()}
            className="print-sheet max-h-[88vh] w-full max-w-3xl overflow-y-auto no-scrollbar rounded-3xl bg-white p-6 sm:p-8 shadow-2xl space-y-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-deep-teal pb-5">
              <div>
                <Logo />
                <p id="brochure-modal-title" className="mt-2 font-ui text-xs font-semibold uppercase tracking-wider text-teal">
                  {college ? `${college.name} — Course Brochure` : 'Group Prospectus & Course Summary'} · Session {SITE.sessionLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close brochure preview"
                className="no-print flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-deep-teal hover:bg-mint-soft"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Colleges content */}
            <div className="space-y-6">
              {collegesToShow.map((col) => {
                const courses = COURSES.filter((c) => c.collegeSlug === col.slug)
                return (
                  <section key={col.slug} className="rounded-2xl border border-line bg-off-white/70 p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-serif text-[20px] font-semibold text-deep-teal">
                        {col.name}
                      </h3>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-ui text-[11px] font-semibold text-white"
                        style={{ backgroundColor: col.accentHex }}
                      >
                        {col.courseCodes.join(' · ')}
                      </span>
                    </div>
                    <p className="text-xs font-ui text-teal font-medium">{col.affiliation}</p>

                    <div className="space-y-3 pt-1">
                      {courses.map((course) => (
                        <div key={course.code} className="rounded-xl border border-line bg-white p-4 text-sm space-y-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-semibold text-deep-teal">{course.name}</p>
                            <span className="font-ui text-xs text-teal font-semibold">{course.seats}</span>
                          </div>
                          <p className="text-ink"><strong>Duration:</strong> {course.duration}</p>
                          <p className="text-ink"><strong>Eligibility:</strong> {course.eligibility}</p>
                          <p className="text-muted text-xs"><strong>Core subjects:</strong> {course.coreSubjects}</p>
                          <p className="text-muted text-xs"><strong>Careers:</strong> {course.careerScope}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )
              })}
            </div>

            {/* Footer contacts */}
            <div className="rounded-xl bg-mint-soft px-5 py-4 text-xs sm:text-sm text-deep-teal space-y-1">
              <p className="font-ui font-semibold">Admissions Desk · {SITE.trustName}</p>
              <p>{SITE.address}</p>
              <p>
                Phone: {SITE.primaryPhone} / {SITE.secondaryPhone} · Email: {SITE.emailDisplay}
              </p>
            </div>

            <div className="no-print flex flex-wrap justify-end gap-3 pt-2">
              <Link to="/apply" onClick={onClose} className="btn-secondary">
                Apply online
              </Link>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-primary"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                Print / Save PDF
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
