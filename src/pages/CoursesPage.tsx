import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, FileDown, Scale, Search, X } from '../components/Icons'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { BrochureModal } from '../components/BrochureModal'
import { EditorialMedia, type MediaVariant } from '../components/EditorialMedia'
import { Reveal3D, TiltCard3D } from '../components/Motion3D'
import { usePortal } from '../context/PortalContext'
import { COLLEGES, COURSES, type CollegeSlug } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

const COURSE_MEDIA: Record<CollegeSlug, MediaVariant> = {
  physiotherapy: 'skill-lab',
  'allied-health': 'allied-lab',
  nursing: 'nursing',
  'occupational-therapy': 'ot-studio',
}

export function CoursesPage() {
  usePageMeta(
    'Colleges and Courses',
    'Search, filter and compare BPT, MPT, BMLS, BAOTT, GNM and BOT courses across SMH Group of Institutions.'
  )
  const { notify } = usePortal()
  const [query, setQuery] = useState('')
  const [collegeFilter, setCollegeFilter] = useState<CollegeSlug | 'all'>('all')
  const [levelFilter, setLevelFilter] = useState<'all' | 'UG' | 'PG' | 'Diploma'>('all')
  const [compareCodes, setCompareCodes] = useState<string[]>([])
  const [compareOpen, setCompareOpen] = useState(false)
  const [brochureOpen, setBrochureOpen] = useState(false)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return COURSES.filter((course) => {
      const matchCollege = collegeFilter === 'all' || course.collegeSlug === collegeFilter
      const matchLevel = levelFilter === 'all' || course.level === levelFilter
      const matchQuery =
        !q ||
        course.name.toLowerCase().includes(q) ||
        course.code.toLowerCase().includes(q) ||
        course.collegeShort.toLowerCase().includes(q) ||
        course.coreSubjects.toLowerCase().includes(q) ||
        course.overview.toLowerCase().includes(q)
      return matchCollege && matchLevel && matchQuery
    })
  }, [query, collegeFilter, levelFilter])

  const comparedCourses = COURSES.filter((c) => compareCodes.includes(c.code))

  const toggleCompare = (code: string) => {
    setCompareCodes((prev) => {
      if (prev.includes(code)) return prev.filter((c) => c !== code)
      if (prev.length >= 3) {
        notify('You can compare up to 3 courses side by side.', 'info')
        return prev
      }
      return [...prev, code]
    })
  }

  const getAccent = (slug: CollegeSlug) =>
    COLLEGES.find((c) => c.slug === slug)?.accentHex ?? '#0F4C4A'

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src="/images/skill-lab.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
        />
        <div className="container-smh relative z-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
            <h1 className="font-serif text-white">Colleges and courses</h1>
            <p className="mt-3 max-w-2xl text-[18px] text-mint/90">
              Search, filter and compare up to 3 programmes side by side across our four
              institutions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBrochureOpen(true)}
            className="btn-secondary-light w-fit shrink-0 backdrop-blur-sm"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            Download prospectus
          </button>
        </div>
      </section>

      <section className="container-smh py-8 md:py-12">
        <div className="mb-8 rounded-xl border border-amber/40 bg-warning-bg px-5 py-3.5 text-[15px] text-warning">
          <strong>Admission note:</strong> Confirm active affiliation orders, current fees and
          NEET UG / KCET updates with the admissions desk at{' '}
          <a href="tel:+916360083983" className="underline font-medium">
            +91 63600 83983
          </a>
          .
        </div>

        {/* Search & filters */}
        <div className="card-smh p-5 md:p-6 shadow-sm">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-5">
              <label htmlFor="course-search" className="form-label">
                Search courses or subjects
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="course-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Try BPT, Anatomy, Nursing, lab..."
                  className="form-field pl-11"
                />
              </div>
            </div>

            <div className="md:col-span-4">
              <label htmlFor="college-filter" className="form-label">
                College
              </label>
              <select
                id="college-filter"
                value={collegeFilter}
                onChange={(e) => setCollegeFilter(e.target.value as CollegeSlug | 'all')}
                className="form-field"
              >
                <option value="all">All four colleges</option>
                {COLLEGES.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="level-filter" className="form-label">
                Level
              </label>
              <select
                id="level-filter"
                value={levelFilter}
                onChange={(e) =>
                  setLevelFilter(e.target.value as 'all' | 'UG' | 'PG' | 'Diploma')
                }
                className="form-field"
              >
                <option value="all">All levels</option>
                <option value="UG">Undergraduate (UG)</option>
                <option value="PG">Postgraduate (PG)</option>
                <option value="Diploma">Diploma</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted">
              Showing {filtered.length} of {COURSES.length} programmes
            </p>
            {compareCodes.length > 0 && (
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-deep-teal px-4 py-1.5 font-ui text-xs font-semibold text-white hover:bg-teal"
              >
                <Scale className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                Compare selected ({compareCodes.length}/3)
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="card-smh p-10 text-center">
              <p className="font-ui text-[16px] font-medium text-deep-teal">
                No courses match your filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setCollegeFilter('all')
                  setLevelFilter('all')
                }}
                className="btn-secondary mt-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filtered.map((course, idx) => {
                const accent = getAccent(course.collegeSlug)
                const isSelected = compareCodes.includes(course.code)
                return (
                  <Reveal3D key={course.code} delay={idx * 0.05} rotateX={12}>
                    <TiltCard3D maxTilt={4} className="group">
                      <article className="card-smh flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow group-hover:shadow-elevated">
                        <div className="relative">
                          <EditorialMedia
                            variant={COURSE_MEDIA[course.collegeSlug]}
                            aspect="aspect-[16/8]"
                            accentHex={accent}
                            className="rounded-none border-0 border-b border-line shadow-none"
                          />
                          <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="inline-flex items-center rounded-full px-3 py-1 font-ui text-xs font-semibold text-white shadow"
                                style={{ backgroundColor: accent }}
                              >
                                {course.collegeShort}
                              </span>
                              <span className="rounded-full bg-white/95 px-2.5 py-1 font-ui text-xs font-semibold text-deep-teal shadow">
                                {course.level} · {course.code}
                              </span>
                            </div>

                            <button
                              type="button"
                              onClick={() => toggleCompare(course.code)}
                              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-ui text-xs font-semibold shadow transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-amber text-deep-teal'
                                  : 'bg-white/95 text-deep-teal hover:bg-mint'
                              }`}
                            >
                              {isSelected ? (
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              {isSelected ? 'Added' : 'Compare'}
                            </button>
                          </div>
                        </div>

                        <div className="flex flex-1 flex-col p-6">
                          <h2 className="font-serif text-[22px] font-semibold text-deep-teal leading-snug">
                            {course.name}
                          </h2>
                          <p className="mt-2 flex-1 text-[15px] text-muted">{course.overview}</p>

                          <dl className="mt-4 grid grid-cols-1 gap-2 rounded-xl bg-off-white p-3.5 text-sm sm:grid-cols-2">
                            <div>
                              <dt className="font-ui text-xs font-medium text-muted">Duration</dt>
                              <dd className="mt-0.5 font-medium text-deep-teal">
                                {course.duration}
                              </dd>
                            </div>
                            <div>
                              <dt className="font-ui text-xs font-medium text-muted">Intake</dt>
                              <dd className="mt-0.5 font-medium text-teal">{course.seats}</dd>
                            </div>
                            <div className="sm:col-span-2">
                              <dt className="font-ui text-xs font-medium text-muted">
                                Eligibility
                              </dt>
                              <dd className="mt-0.5 text-ink">{course.eligibility}</dd>
                            </div>
                          </dl>

                          {/* Core subjects chips */}
                          <div className="mt-3.5 flex flex-wrap gap-1.5">
                            {course.coreSubjects
                              .split(',')
                              .slice(0, 4)
                              .map((subj) => (
                                <span
                                  key={subj}
                                  className="rounded-md bg-mint-soft px-2 py-0.5 font-ui text-[11px] font-medium text-deep-teal"
                                >
                                  {subj.trim()}
                                </span>
                              ))}
                          </div>

                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            <Link
                              to={`/colleges/${course.collegeSlug}`}
                              className="btn-secondary flex-1"
                            >
                              College details
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            </Link>
                            <Link
                              to={`/apply?college=${course.collegeSlug}&course=${course.code}`}
                              className="btn-primary flex-1"
                            >
                              Apply for {course.code}
                            </Link>
                          </div>
                        </div>
                      </article>
                    </TiltCard3D>
                  </Reveal3D>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {/* Sticky bottom comparison tray when courses selected */}
      <AnimatePresence>
        {compareCodes.length > 0 && !compareOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="no-print fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-xl rounded-2xl border border-teal/30 bg-deep-teal px-5 py-3.5 text-white shadow-2xl flex items-center justify-between gap-4"
          >
            <div className="min-w-0">
              <p className="font-ui text-xs text-amber font-semibold">
                {compareCodes.length} of 3 selected to compare
              </p>
              <p className="truncate text-sm text-mint">{compareCodes.join(' · ')}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCompareCodes([])}
                className="rounded-lg px-2.5 py-1.5 text-xs font-ui text-mint/80 hover:text-white"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setCompareOpen(true)}
                className="btn-primary min-h-[38px] py-1.5 px-4 text-sm"
              >
                Compare
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Side-by-side comparison modal */}
      <AnimatePresence>
        {compareOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="compare-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-deep-teal/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 12, opacity: 0 }}
              className="max-h-[88vh] w-full max-w-4xl overflow-auto no-scrollbar rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-6 md:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <h2 id="compare-title" className="text-[24px]">
                  Side-by-side course comparison
                </h2>
                <button
                  type="button"
                  onClick={() => setCompareOpen(false)}
                  aria-label="Close comparison"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-deep-teal hover:bg-mint-soft"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 space-y-4 md:hidden">
                {comparedCourses.map((c) => (
                  <div key={c.code} className="rounded-2xl border border-line bg-off-white p-4 space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-ui text-sm font-bold text-deep-teal">{c.code}</span>
                        <span className="ml-2 text-xs text-muted">{c.collegeShort}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleCompare(c.code)}
                        aria-label={`Remove ${c.code}`}
                        className="rounded-full p-1 text-muted hover:bg-white hover:text-deep-teal"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="font-medium text-deep-teal">{c.name}</p>
                    <p><strong>Duration:</strong> {c.duration}</p>
                    <p><strong>Intake:</strong> <span className="text-teal font-medium">{c.seats}</span></p>
                    <p><strong>Eligibility:</strong> {c.eligibility}</p>
                    <p className="text-muted"><strong>Subjects:</strong> {c.coreSubjects}</p>
                    <Link
                      to={`/apply?college=${c.collegeSlug}&course=${c.code}`}
                      className="btn-primary mt-2 min-h-[40px] py-1.5 px-4 text-sm w-full"
                    >
                      Apply for {c.code}
                    </Link>
                  </div>
                ))}
              </div>

              <div className="mt-5 hidden md:block overflow-x-auto no-scrollbar">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-deep-teal text-white font-ui">
                      <th className="p-3.5 rounded-tl-xl w-36">Detail</th>
                      {comparedCourses.map((c) => (
                        <th key={c.code} className="p-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span>{c.code}</span>
                            <button
                              type="button"
                              onClick={() => toggleCompare(c.code)}
                              aria-label={`Remove ${c.code}`}
                              className="rounded p-0.5 text-mint/75 hover:text-white"
                            >
                              <X className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                          <span className="mt-0.5 block text-xs font-normal text-mint/85">
                            {c.collegeShort}
                          </span>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Programme</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5 font-medium text-deep-teal">
                          {c.name}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Duration</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5">{c.duration}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Intake</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5 text-teal font-medium">{c.seats}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Eligibility</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5">{c.eligibility}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Core subjects</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5 text-muted">{c.coreSubjects}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Career scope</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5">{c.careerScope}</td>
                      ))}
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold text-deep-teal bg-off-white">Apply</td>
                      {comparedCourses.map((c) => (
                        <td key={c.code} className="p-3.5">
                          <Link
                            to={`/apply?college=${c.collegeSlug}&course=${c.code}`}
                            className="btn-primary min-h-[38px] py-1.5 px-4 text-xs w-full"
                          >
                            Apply for {c.code}
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  )
}
