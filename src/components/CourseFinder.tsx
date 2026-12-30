import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COLLEGES, COURSES, ELIGIBILITY_PATHS } from '../data/siteData'

/** Interactive homepage Course & Eligibility Finder */
export function CourseFinder() {
  const [selectedPathId, setSelectedPathId] = useState(ELIGIBILITY_PATHS[0].id)
  const activePath =
    ELIGIBILITY_PATHS.find((p) => p.id === selectedPathId) ?? ELIGIBILITY_PATHS[0]
  const matchingCourses = COURSES.filter((c) => activePath.courseCodes.includes(c.code))

  const getAccent = (slug: string) =>
    COLLEGES.find((c) => c.slug === slug)?.accentHex ?? '#0F4C4A'

  return (
    <div className="rounded-3xl border border-line bg-white p-6 md:p-10 shadow-elevated">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-mint px-3 py-1 font-ui text-xs font-semibold text-deep-teal">
            <GraduationCap className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
            Quick Eligibility Finder
          </span>
          <h2 className="mt-3 text-[26px] md:text-[34px]">Which course fits your background?</h2>
          <p className="mt-1 text-muted">
            Select your qualification to instantly see matching SMH programmes.
          </p>
        </div>
        <Link
          to="/courses"
          className="font-ui text-sm font-semibold text-teal hover:underline underline-offset-4 shrink-0"
        >
          Compare all courses →
        </Link>
      </div>

      {/* Interactive selector pills */}
      <div
        role="tablist"
        aria-label="Select your educational background"
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {ELIGIBILITY_PATHS.map((path) => {
          const isActive = path.id === selectedPathId
          return (
            <button
              key={path.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedPathId(path.id)}
              className={`rounded-2xl border p-4 text-left transition-all cursor-pointer ${
                isActive
                  ? 'border-deep-teal bg-deep-teal text-white shadow-md -translate-y-0.5'
                  : 'border-line bg-off-white text-deep-teal hover:border-teal/50 hover:bg-mint-soft'
              }`}
            >
              <p className="font-ui text-[15px] font-semibold leading-snug">{path.label}</p>
              <p
                className={`mt-1 text-xs leading-snug ${
                  isActive ? 'text-mint/85' : 'text-muted'
                }`}
              >
                {path.subtitle}
              </p>
            </button>
          )
        })}
      </div>

      {/* Animated matching courses grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedPathId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {matchingCourses.map((course) => {
            const accent = getAccent(course.collegeSlug)
            return (
              <div
                key={course.code}
                className="flex flex-col rounded-2xl border border-line bg-off-white/70 p-5 transition-colors hover:bg-white hover:border-teal/35"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-full px-2.5 py-0.5 font-ui text-[11px] font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {course.code}
                  </span>
                  <span className="font-ui text-xs font-medium text-muted">
                    {course.level} · {course.seats}
                  </span>
                </div>
                <h3 className="mt-3 font-ui text-[16px] font-semibold text-deep-teal leading-snug">
                  {course.name}
                </h3>
                <p className="mt-1.5 text-sm text-muted flex-1">{course.duration}</p>
                <div className="mt-4 flex items-center gap-2.5">
                  <Link
                    to={`/apply?college=${course.collegeSlug}&course=${course.code}`}
                    className="btn-primary min-h-[38px] py-1.5 px-4 text-sm flex-1"
                  >
                    Apply now
                  </Link>
                  <Link
                    to={`/colleges/${course.collegeSlug}`}
                    aria-label={`View ${course.code} details`}
                    className="inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-lg border border-teal/40 text-teal hover:bg-mint"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
