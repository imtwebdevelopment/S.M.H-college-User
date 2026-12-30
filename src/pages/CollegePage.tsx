import { ArrowLeft, Briefcase, CheckCircle2, FileDown, GraduationCap, Mail, Phone, ShieldCheck } from '../components/Icons'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BrochureModal } from '../components/BrochureModal'
import { EditorialMedia, type MediaVariant } from '../components/EditorialMedia'
import { FaqAccordion } from '../components/FaqAccordion'
import { Reveal3D, ScrollTilt3D, TiltCard3D } from '../components/Motion3D'
import { COLLEGES, COURSES, type CollegeSlug } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'
import { NotFoundPage } from './NotFoundPage'

const COLLEGE_HERO_IMG: Record<CollegeSlug, string> = {
  physiotherapy: '/images/skill-lab.jpg',
  'allied-health': '/images/allied-lab.jpg',
  nursing: '/images/nursing-care.jpg',
  'occupational-therapy': '/images/ot-studio.jpg',
}

const COLLEGE_MEDIA_VARIANT: Record<CollegeSlug, MediaVariant> = {
  physiotherapy: 'skill-lab',
  'allied-health': 'allied-lab',
  nursing: 'nursing',
  'occupational-therapy': 'ot-studio',
}

export function CollegePage() {
  const { slug } = useParams<{ slug: string }>()
  const [brochureOpen, setBrochureOpen] = useState(false)
  const college = COLLEGES.find((c) => c.slug === slug)

  usePageMeta(
    college ? college.name : 'College not found',
    college ? `${college.name} — ${college.overview}` : 'SMH Colleges page not found.'
  )

  if (!college) {
    return <NotFoundPage />
  }

  const courses = COURSES.filter((c) => c.collegeSlug === college.slug)

  return (
    <div className="overflow-x-clip">
      {/* Real photo hero banner with college accent */}
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src={COLLEGE_HERO_IMG[college.slug]}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#062423]/92 via-[#0A3534]/80 to-[#0A3534]/45"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-1.5 w-full"
          style={{ backgroundColor: college.accentHex }}
        />
        <div className="container-smh relative z-10">
          <Link
            to="/courses"
            className="mb-5 inline-flex items-center gap-1.5 font-ui text-sm font-medium text-mint/85 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All colleges and courses
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center rounded-full px-3 py-1 font-ui text-xs font-semibold text-white shadow"
              style={{ backgroundColor: college.accentHex }}
            >
              {college.shortTitle === 'Occupational Th.'
                ? 'Occupational Therapy'
                : college.shortTitle}
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-ui text-xs text-mint/90 backdrop-blur-sm">
              {college.courseCodes.join(' · ')}
            </span>
          </div>

          <h1 className="mt-4 font-serif text-white">{college.name}</h1>
          <p className="mt-3 max-w-2xl text-[18px] text-mint/90">{college.tagline}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to={`/apply?college=${college.slug}&course=${courses[0]?.code ?? ''}`}
              className="btn-primary px-6"
            >
              Apply now
            </Link>
            <button
              type="button"
              onClick={() => setBrochureOpen(true)}
              className="btn-secondary-light backdrop-blur-sm"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Get brochure
            </button>
          </div>
        </div>
      </section>

      <section className="container-smh py-8 md:py-12">
        {/* Summary cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {courses.map((course, idx) => (
            <Reveal3D key={course.code} delay={idx * 0.06}>
              <TiltCard3D maxTilt={6}>
                <div className="card-smh h-full p-6 shadow-sm">
                  <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                  <p className="font-ui text-lg font-semibold text-deep-teal">{course.code}</p>
                  <p className="mt-1 text-[15px] text-muted">{course.duration}</p>
                  <p className="mt-1.5 text-xs font-ui font-medium text-teal">
                    Intake: {course.seats}
                  </p>
                </div>
              </TiltCard3D>
            </Reveal3D>
          ))}
          <Reveal3D delay={0.14}>
            <TiltCard3D maxTilt={6}>
              <div className="card-smh h-full p-6 shadow-sm">
                <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <div className="flex items-center gap-2 font-ui text-lg font-semibold text-deep-teal">
                  <ShieldCheck className="h-5 w-5 text-teal shrink-0" aria-hidden="true" />
                  <span>Affiliation &amp; intake</span>
                </div>
                <p className="mt-1.5 text-[14px] text-ink leading-snug">{college.affiliation}</p>
                <p className="mt-1 text-xs font-ui font-medium text-teal">{college.intake}</p>
              </div>
            </TiltCard3D>
          </Reveal3D>
        </div>

        {/* Direct contact & verification note */}
        <Reveal3D className="mt-6">
          <div className="rounded-2xl border border-line bg-mint/65 p-5 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p className="font-ui text-sm font-semibold text-deep-teal">
                Direct admissions desk — {college.shortTitle}
              </p>
              {college.affiliationNote && (
                <p className="text-sm text-muted max-w-2xl">{college.affiliationNote}</p>
              )}
              {college.emailNote && (
                <p className="text-xs text-muted">{college.emailNote}</p>
              )}
            </div>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 w-full md:w-auto md:shrink-0">
              {college.phones.map((p) => (
                <a
                  key={p.tel}
                  href={`tel:${p.tel}`}
                  className="btn-secondary min-h-[42px] bg-white py-2 text-sm w-full sm:w-auto"
                >
                  <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {p.display}
                </a>
              ))}
              <a
                href={`mailto:${college.email}`}
                className="btn-secondary min-h-[42px] bg-white py-2 text-sm w-full sm:w-auto break-all"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {college.email}
              </a>
            </div>
          </div>
        </Reveal3D>

        {/* Overview + Real Photo */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal3D>
              <span className="mb-3 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
              <h2>Overview</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink">{college.overview}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-muted">
                {college.bannerDescription}
              </p>
            </Reveal3D>
          </div>
          <div className="lg:col-span-6">
            <ScrollTilt3D tiltRange={7} yRange={24}>
              <EditorialMedia
                variant={COLLEGE_MEDIA_VARIANT[college.slug]}
                caption={`${college.name} — practical learning environment`}
                accentHex={college.accentHex}
                className="shadow-elevated"
              />
            </ScrollTilt3D>
          </div>
        </div>

        {/* Course cards on mobile (zero scrollbar) + table on desktop */}
        <Reveal3D className="mt-14">
          <h2>Courses offered</h2>
          <div className="mt-4 space-y-4 md:hidden">
            {courses.map((course) => (
              <div key={course.code} className="card-smh rounded-2xl p-5 space-y-3 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="rounded-full px-3 py-0.5 font-ui text-xs font-semibold text-white"
                    style={{ backgroundColor: college.accentHex }}
                  >
                    {course.code}
                  </span>
                  <span className="font-ui text-xs font-medium text-teal">{course.seats}</span>
                </div>
                <h3 className="font-serif text-[20px] font-semibold text-deep-teal leading-snug">
                  {course.name}
                </h3>
                <dl className="space-y-2 text-sm">
                  <div>
                    <dt className="font-ui text-xs font-semibold text-muted uppercase">Duration</dt>
                    <dd className="text-ink">{course.duration}</dd>
                  </div>
                  <div>
                    <dt className="font-ui text-xs font-semibold text-muted uppercase">Eligibility</dt>
                    <dd className="text-ink">{course.eligibility}</dd>
                  </div>
                  {course.specializations && (
                    <div>
                      <dt className="font-ui text-xs font-semibold text-muted uppercase">
                        Specialisations
                      </dt>
                      <dd className="text-ink">{course.specializations}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-ui text-xs font-semibold text-muted uppercase">
                      Core subjects
                    </dt>
                    <dd className="text-muted">{course.coreSubjects}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>

          <div className="mt-4 hidden md:block overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-deep-teal text-white font-ui text-sm font-medium">
                  <th className="px-5 py-4">Course</th>
                  <th className="px-5 py-4">Duration &amp; intake</th>
                  <th className="px-5 py-4">Eligibility &amp; specialisations</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-[15px]">
                {courses.map((course, idx) => (
                  <tr
                    key={course.code}
                    className={idx % 2 === 1 ? 'bg-off-white' : 'bg-white'}
                  >
                    <td className="px-5 py-4 align-top">
                      <p className="font-semibold text-deep-teal">{course.name}</p>
                      <p className="mt-1 text-xs text-muted">
                        <strong>Core subjects:</strong> {course.coreSubjects}
                      </p>
                    </td>
                    <td className="px-5 py-4 align-top text-ink">
                      <p>{course.duration}</p>
                      <p className="mt-1 text-xs font-ui font-medium text-teal">{course.seats}</p>
                    </td>
                    <td className="px-5 py-4 align-top text-ink">
                      <p>{course.eligibility}</p>
                      {course.specializations && (
                        <p className="mt-1 text-xs text-muted">
                          <strong>Specialisations:</strong> {course.specializations}
                        </p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal3D>

        {/* What you learn & Careers */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal3D delay={0.05}>
            <div className="card-smh h-full p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: college.accentHex }}
                >
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-[22px]">What you will learn</h2>
              </div>
              <p className="mt-4 text-[16px] leading-relaxed text-ink">
                {college.whatYouLearn.charAt(0).toUpperCase() + college.whatYouLearn.slice(1)}
              </p>
            </div>
          </Reveal3D>

          <Reveal3D delay={0.12}>
            <div className="card-smh h-full p-7 shadow-sm">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
                  style={{ backgroundColor: college.accentHex }}
                >
                  <Briefcase className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="text-[22px]">Careers</h2>
              </div>
              <p className="mt-4 text-[16px] leading-relaxed text-ink">
                {college.careers.charAt(0).toUpperCase() + college.careers.slice(1)}
              </p>
            </div>
          </Reveal3D>
        </div>

        {/* Facilities */}
        <Reveal3D className="mt-12">
          <div className="card-smh p-6 md:p-8 shadow-sm">
            <h2 className="text-[24px]">Facilities &amp; training</h2>
            <p className="mt-1 text-sm text-muted">[Keep only the facilities that exist]</p>
            <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {college.facilities.map((facility) => (
                <li key={facility} className="flex items-start gap-2.5 text-[16px]">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <span>{facility}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal3D>

        {/* College FAQs */}
        <Reveal3D className="mt-12">
          <h2 className="mb-4 text-[24px]">Frequently asked questions</h2>
          <FaqAccordion items={college.faqs} />
        </Reveal3D>
      </section>

      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        college={college}
      />
    </div>
  )
}
