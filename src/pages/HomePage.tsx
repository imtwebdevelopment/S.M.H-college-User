import {
  ArrowDown,
  ArrowRight,
  Award,
  CheckCircle2,
  FileDown,
  HeartHandshake,
  Microscope,
  Phone,
  Quote,
  ShieldCheck,
  Stethoscope,
} from '../components/Icons'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatedCounter } from '../components/AnimatedCounter'
import { BrochureModal } from '../components/BrochureModal'
import { CampusSpotlight } from '../components/CampusSpotlight'
import { CourseFinder } from '../components/CourseFinder'
import { EditorialMedia, type MediaVariant } from '../components/EditorialMedia'
import { IconBadge } from '../components/IconBadge'
import { InlineEnquiryStrip } from '../components/InlineEnquiryStrip'
import {
  HeroParallaxStage,
  Reveal3D,
  ScrollTilt3D,
  TiltCard3D,
} from '../components/Motion3D'
import { Stepper } from '../components/Stepper'
import {
  CARE_PILLARS,
  COLLEGES,
  HOME_HIGHLIGHTS,
  HOME_STATS,
  HOME_WHY_US,
  SITE,
  TESTIMONIALS,
  type CollegeSlug,
} from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

const COLLEGE_MEDIA: Record<CollegeSlug, MediaVariant> = {
  physiotherapy: 'skill-lab',
  'allied-health': 'allied-lab',
  nursing: 'nursing',
  'occupational-therapy': 'ot-studio',
}

const HIGHLIGHT_MEDIA: MediaVariant[] = ['skill-lab', 'clinical', 'library']
const HIGHLIGHT_ICONS = [Microscope, Stethoscope, HeartHandshake]

export function HomePage() {
  const [brochureOpen, setBrochureOpen] = useState(false)
  usePageMeta(
    'Home',
    'SMH Colleges in Bidarahalli, Bengaluru — Physiotherapy (BPT, MPT), Allied Health Sciences (BMLS, BAOTT), Nursing (GNM) and Occupational Therapy (BOT).'
  )

  return (
    <div className="overflow-x-clip">
      {/* Full-bleed 3D parallax hero with real AI campus photography */}
      <HeroParallaxStage
        imageSrc="/images/hero-campus.jpg"
        imageAlt="SMH Group of Institutions modern health sciences campus courtyard in morning sunlight"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 lg:items-center">
          {/* Left editorial headline & CTAs */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[2px] w-9 rounded-full bg-amber shrink-0" aria-hidden="true" />
              <p className="font-ui text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em] text-amber">
                {SITE.trustName} · Bengaluru
              </p>
            </div>

            <h1 className="mt-4 font-serif text-[34px] leading-[1.12] font-normal text-white sm:text-[48px] lg:text-[60px]">
              Learn to heal.
              <br />
              <span className="text-amber italic">Train to serve.</span>
            </h1>

            <p className="mt-4 sm:mt-5 max-w-xl text-[16px] leading-relaxed text-mint/92 sm:text-[18px]">
              Preparing compassionate healthcare professionals across{' '}
              <strong className="font-semibold text-white">Physiotherapy</strong>,{' '}
              <strong className="font-semibold text-white">Allied Health Sciences</strong>,{' '}
              <strong className="font-semibold text-white">Nursing</strong> and{' '}
              <strong className="font-semibold text-white">Occupational Therapy</strong> with
              practice-first labs and supervised clinical mentoring.
            </p>

            {/* Trust highlights row */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-[13px] font-ui text-mint/85">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-amber shrink-0" aria-hidden="true" />
                RGUHS &amp; KSNC Listed
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-amber shrink-0" aria-hidden="true" />
                40 BPT · 60 GNM Seats
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-amber shrink-0" aria-hidden="true" />
                Online Application Portal
              </span>
            </div>

            {/* Responsive full-width mobile CTAs -> inline desktop CTAs */}
            <div className="mt-7 sm:mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to="/apply"
                className="btn-primary w-full sm:w-auto px-7 py-3 shadow-lg shadow-amber/20 hover:-translate-y-0.5"
              >
                Apply now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/courses"
                className="btn-secondary-light w-full sm:w-auto px-6 py-3 backdrop-blur-sm"
              >
                Explore courses
              </Link>
              <a
                href={SITE.phoneHref}
                className="hidden sm:inline-flex items-center gap-1.5 px-2 py-2 font-ui text-sm font-medium text-mint/90 hover:text-amber transition-colors"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {SITE.primaryPhone}
              </a>
            </div>
          </div>

          {/* Right interactive college hub card — visible on BOTH mobile & desktop */}
          <div className="lg:col-span-5">
            <TiltCard3D maxTilt={6}>
              <div className="glass-dark lg:animate-float-slow rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-2xl">
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-3.5 sm:pb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src="/images/smh-official-logo.jpg"
                      alt="SMH Group of Institutions — Sugnana Education Trust"
                      className="h-11 w-11 sm:h-14 sm:w-14 shrink-0 rounded-xl bg-white p-1 object-contain shadow-sm"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-serif text-[16px] sm:text-[18px] font-semibold text-white leading-tight">
                        SMH Group of Institutions
                      </p>
                      <p className="font-ui text-[11px] sm:text-xs text-amber mt-0.5">
                        4 Institutions · 6 Programmes
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clickable 2x2 discipline tiles */}
                <div className="mt-3.5 sm:mt-4 grid grid-cols-2 gap-2.5 sm:gap-3 text-sm">
                  {COLLEGES.map((college) => (
                    <Link
                      key={college.slug}
                      to={`/colleges/${college.slug}`}
                      className="group rounded-xl sm:rounded-2xl border border-white/10 bg-white/10 p-3 sm:p-3.5 transition-all hover:border-amber/50 hover:bg-white/16"
                    >
                      <span
                        className="mb-1.5 block h-1 w-6 rounded-full"
                        style={{ backgroundColor: college.accentHex }}
                        aria-hidden="true"
                      />
                      <p className="font-ui text-[11px] sm:text-xs text-mint/80 leading-tight">
                        {college.shortTitle === 'Occupational Th.'
                          ? 'Occupational Th.'
                          : college.shortTitle}
                      </p>
                      <p className="mt-0.5 flex items-center justify-between gap-1 font-ui text-[13px] sm:text-sm font-semibold text-white">
                        <span>{college.courseCodes.join(' · ')}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 text-amber opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </p>
                    </Link>
                  ))}
                </div>

                <div className="mt-3.5 sm:mt-4 flex items-center justify-between gap-2 text-[11px] sm:text-xs text-mint/85">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-amber shrink-0" aria-hidden="true" />
                    <span>Live application tracking</span>
                  </span>
                  <Link
                    to="/admissions"
                    className="font-ui font-semibold text-amber hover:underline underline-offset-4 shrink-0"
                  >
                    How to apply →
                  </Link>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>

        {/* Desktop scroll cue */}
        <div className="hidden lg:flex justify-center mt-6">
          <a
            href="#stats-strip"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-ui text-xs text-mint/80 hover:bg-white/12 hover:text-white transition-colors"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5 text-amber animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </HeroParallaxStage>

      {/* Amber announcement strip — clean mobile layout */}
      <div className="relative z-20 bg-amber text-deep-teal shadow-sm">
        <div className="container-smh flex flex-col items-center justify-center gap-1 py-2.5 sm:flex-row sm:flex-wrap sm:gap-x-3 sm:py-3 text-center font-ui text-[13px] font-medium sm:text-[15px]">
          <span>Admission enquiries for 2027–28 are welcome</span>
          <span className="hidden sm:inline opacity-45">·</span>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 text-xs sm:text-[14px]">
            <a
              href={`tel:${SITE.primaryPhoneTel}`}
              className="font-semibold underline underline-offset-4 hover:opacity-80"
            >
              {SITE.primaryPhone}
            </a>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:opacity-80"
            >
              Admission guide
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Animated Key Stats Strip */}
      <section
        id="stats-strip"
        className="border-b border-line bg-white"
        aria-label="Institution highlights"
      >
        <div className="container-smh py-5 sm:py-6">
          <div className="grid grid-cols-2 gap-y-6 gap-x-4 md:grid-cols-4 md:divide-x md:divide-line">
            {HOME_STATS.map((stat) => (
              <div key={stat.label} className="text-center md:px-4">
                <p className="font-serif text-[30px] sm:text-[36px] font-bold leading-none text-deep-teal md:text-[42px]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1.5 sm:mt-2 font-ui text-[11px] font-medium text-muted sm:text-[13px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Inline Admission Enquiry Bar (MVM-inspired) */}
      <section className="container-smh pt-8 md:pt-10">
        <Reveal3D rotateX={8}>
          <InlineEnquiryStrip />
        </Reveal3D>
      </section>

      {/* Four colleges grid with real photos + interactive 3D tilt */}
      <section className="container-smh py-10 md:py-14" aria-labelledby="colleges-heading">
        <Reveal3D>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
              <h2 id="colleges-heading" className="text-[28px] md:text-[36px]">
                Our four colleges
              </h2>
              <p className="mt-2 max-w-xl text-muted">
                Choose a discipline to explore hands-on labs, course eligibility, clinical exposure
                and career pathways.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-teal hover:underline underline-offset-4"
            >
              Compare all 6 courses
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal3D>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COLLEGES.map((college, idx) => (
            <Reveal3D key={college.slug} delay={idx * 0.08} rotateX={18}>
              <TiltCard3D maxTilt={7} className="group">
                <Link
                  to={`/colleges/${college.slug}`}
                  className="card-smh flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 group-hover:shadow-elevated"
                >
                  <div className="relative">
                    <EditorialMedia
                      variant={COLLEGE_MEDIA[college.slug]}
                      aspect="aspect-[4/3]"
                      accentHex={college.accentHex}
                      className="rounded-none border-0 border-b border-line shadow-none"
                    />
                    <span
                      className="absolute bottom-3 left-3 inline-flex items-center rounded-full px-3 py-1 font-ui text-[11px] font-semibold text-white shadow-md"
                      style={{ backgroundColor: college.accentHex }}
                    >
                      {college.courseCodes.join(' · ')}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 md:p-6">
                    <h3 className="font-ui text-[18px] font-semibold text-deep-teal leading-snug">
                      {college.shortTitle === 'Occupational Th.'
                        ? 'Occupational Therapy'
                        : college.shortTitle}
                    </h3>
                    <p className="mt-2 flex-1 text-[15px] text-muted leading-relaxed">
                      {college.overview}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 font-ui text-sm font-semibold text-teal">
                      Explore college
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </TiltCard3D>
            </Reveal3D>
          ))}
        </div>
      </section>

      {/* Interactive Course & Eligibility Finder */}
      <section className="container-smh pb-10 md:pb-14">
        <Reveal3D rotateX={10}>
          <CourseFinder />
        </Reveal3D>
      </section>

      {/* Scroll-driven 3D Five-step admission strip */}
      <section className="relative overflow-hidden border-y border-line bg-white py-10 md:py-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-mint/60 blur-3xl"
        />
        <div className="container-smh relative">
          <Reveal3D>
            <div className="mx-auto max-w-2xl text-center">
              <span className="mx-auto mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
              <h2 className="text-[28px] md:text-[36px]">Five clear steps to admission</h2>
              <p className="mt-2 text-muted">
                A guided digital workflow from mobile OTP registration to downloading your admission
                letter.
              </p>
            </div>
          </Reveal3D>

          <ScrollTilt3D tiltRange={9} yRange={20} className="mx-auto mt-7 max-w-6xl">
            <div className="rounded-3xl border border-line bg-off-white/80 p-4 sm:p-6 md:p-8 shadow-elevated backdrop-blur-sm">
              <Stepper currentStep={2} highlightCurrent />
              <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3">
                <Link to="/apply" className="btn-primary px-6">
                  Start step 1: Register
                </Link>
                <Link to="/admissions" className="btn-secondary">
                  Checklist &amp; fees
                </Link>
              </div>
            </div>
          </ScrollTilt3D>
        </div>
      </section>

      {/* Welcome & Why study with us — 3D scroll showcase */}
      <section className="container-smh py-10 md:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal3D>
              <span className="mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
              <h2 className="text-[28px] md:text-[36px]">Welcome to {SITE.brandName}</h2>
              <p className="mt-4 text-[17px] leading-relaxed text-ink">
                Healthcare needs skilled people with steady hands and kind hearts. Our colleges
                bring together four health science disciplines, so students learn their own
                profession and understand how a care team works.
              </p>

              <ul className="mt-6 space-y-3.5">
                {HOME_WHY_US.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint text-teal">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[16px] text-ink">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/about" className="btn-primary">
                  Read our story
                </Link>
                <Link to="/campus-life" className="btn-secondary">
                  Tour campus life
                </Link>
              </div>
            </Reveal3D>
          </div>

          <div className="lg:col-span-6">
            <ScrollTilt3D tiltRange={8} yRange={24}>
              <div className="relative">
                <EditorialMedia
                  variant="skill-lab"
                  aspect="aspect-[4/3]"
                  className="shadow-elevated"
                />
                <div className="glass-light mt-3 sm:mt-0 sm:absolute sm:-bottom-5 sm:left-6 rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 shadow-lg">
                  <div className="flex items-center gap-3">
                    <IconBadge tone="deep" size="md">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </IconBadge>
                    <div>
                      <p className="font-ui text-sm font-semibold text-deep-teal">
                        Practice-first learning
                      </p>
                      <p className="text-xs text-muted">Skill labs before clinical postings</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollTilt3D>
          </div>
        </div>

        {/* Highlight cards with real photography + 3D hover tilt */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {HOME_HIGHLIGHTS.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx]
            return (
              <Reveal3D key={item.title} delay={idx * 0.09} rotateX={16}>
                <TiltCard3D maxTilt={6} className="group">
                  <div className="card-smh h-full overflow-hidden rounded-2xl shadow-sm transition-shadow group-hover:shadow-elevated">
                    <EditorialMedia
                      variant={HIGHLIGHT_MEDIA[idx]}
                      aspect="aspect-[16/10]"
                      className="rounded-none border-0 border-b border-line shadow-none"
                    />
                    <div className="p-6">
                      <div className="flex items-center gap-3">
                        <IconBadge tone="teal" size="md">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </IconBadge>
                        <div>
                          <h3 className="font-ui text-[17px] font-semibold text-deep-teal leading-tight">
                            {item.title}
                          </h3>
                          <p className="text-sm text-muted">{item.subtitle}</p>
                        </div>
                      </div>
                      <p className="mt-3 text-[15px] text-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </Reveal3D>
            )
          })}
        </div>

        {/* Interactive 3D Campus & Lab Spotlight */}
        <Reveal3D className="mt-12 md:mt-14" rotateX={10}>
          <CampusSpotlight />
        </Reveal3D>

        {/* Three care pillars + draft student/parent voices */}
        <div className="mt-12 md:mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CARE_PILLARS.map((pillar, idx) => (
            <Reveal3D key={pillar.title} delay={idx * 0.07}>
              <div className="card-smh h-full p-6 shadow-sm">
                <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <h3 className="font-ui text-[17px] font-semibold text-deep-teal">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-[15px] text-muted leading-relaxed">{pillar.text}</p>
              </div>
            </Reveal3D>
          ))}
        </div>

        {TESTIMONIALS.length > 0 && (
          <div className="mt-12 md:mt-14">
            <Reveal3D>
              <div className="text-center max-w-2xl mx-auto">
                <span className="mx-auto mb-3 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
                <h2 className="text-[28px] md:text-[34px]">Voices from our community</h2>
              </div>
            </Reveal3D>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((t, idx) => (
                <Reveal3D key={t.role} delay={idx * 0.08}>
                  <TiltCard3D maxTilt={5}>
                    <figure className="card-smh flex h-full flex-col p-6 md:p-7 shadow-sm">
                      <Quote className="h-7 w-7 text-amber/80" aria-hidden="true" />
                      <blockquote className="mt-3 flex-1 font-serif text-[17px] leading-relaxed text-deep-teal italic">
                        {t.quote}
                      </blockquote>
                      <figcaption className="mt-5 border-t border-line pt-4">
                        <p className="font-ui text-sm font-semibold text-deep-teal">{t.name}</p>
                        <p className="text-xs text-muted">{t.role}</p>
                      </figcaption>
                    </figure>
                  </TiltCard3D>
                </Reveal3D>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Closing 3D scroll banner */}
      <section className="container-smh pb-10 md:pb-14">
        <Reveal3D rotateX={12}>
          <div className="relative overflow-hidden rounded-3xl bg-deep-teal px-6 py-10 text-center text-white shadow-elevated md:px-12 md:py-12">
            <img
              src="/images/library.jpg"
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="mx-auto mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
              <h2 className="font-serif text-[28px] font-normal text-white md:text-[38px]">
                Ready to begin your health science career?
              </h2>
              <p className="mt-3 text-[17px] text-mint/90">
                Start your online application or speak with our admissions desk at Bidarahalli,
                Bengaluru.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <Link to="/apply" className="btn-primary px-7 py-3">
                  Apply now
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setBrochureOpen(true)}
                  className="btn-secondary-light px-6 py-3 backdrop-blur-sm"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  Download prospectus
                </button>
                <Link to="/contact" className="btn-secondary-light px-6 py-3">
                  Talk to admissions
                </Link>
              </div>
            </div>
          </div>
        </Reveal3D>
      </section>

      <BrochureModal open={brochureOpen} onClose={() => setBrochureOpen(false)} />
    </div>
  )
}
