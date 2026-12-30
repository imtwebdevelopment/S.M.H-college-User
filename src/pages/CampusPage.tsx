import { Briefcase, CheckCircle2, ShieldAlert } from '../components/Icons'
import { Link } from 'react-router-dom'
import { EditorialMedia } from '../components/EditorialMedia'
import { Reveal3D, TiltCard3D } from '../components/Motion3D'
import { CAMPUS_FACILITIES, SITE } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export function CampusPage() {
  usePageMeta(
    'Campus Life',
    'Explore skill laboratories, library, clinical postings, hostel, transport and anti-ragging safety at SMH Colleges.'
  )

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src="/images/campus-hostel.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-22"
        />
        <div className="container-smh relative z-10">
          <span className="mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-white">Campus life</h1>
          <p className="mt-3 max-w-2xl text-[18px] text-mint/90">
            Learning spaces built for focused study, hands-on practice and student safety in{' '}
            {SITE.shortAddress}.
          </p>
        </div>
      </section>

      <section className="container-smh py-8 md:py-12">
        <div className="mb-8 rounded-xl border border-amber/40 bg-warning-bg px-5 py-3.5 text-[15px] text-warning">
          [Keep only the facilities that exist. Replace illustrative visuals with approved campus
          photos and consent before launch.]
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAMPUS_FACILITIES.map((item, idx) => (
            <Reveal3D key={item.title} delay={idx * 0.06} rotateX={14}>
              <TiltCard3D maxTilt={6} className="group">
                <article className="card-smh flex h-full flex-col overflow-hidden rounded-2xl shadow-sm transition-shadow group-hover:shadow-elevated">
                  <EditorialMedia
                    variant={item.mediaKey}
                    aspect="aspect-[16/10]"
                    className="rounded-none border-0 border-b border-line shadow-none"
                  />
                  <div className="flex-1 p-6">
                    <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                    <h2 className="font-ui text-[18px] font-semibold text-deep-teal">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </article>
              </TiltCard3D>
            </Reveal3D>
          ))}
        </div>

        {/* Career & Clinical Readiness Support */}
        <Reveal3D className="mt-12">
          <div className="card-smh rounded-2xl p-6 md:p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mint text-teal">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[22px]">Career &amp; placement readiness</h2>
                <p className="text-sm text-muted">
                  Practical guidance preparing students for hospitals, clinics and diagnostic labs.
                </p>
              </div>
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                'CV / resume building and clinical interview preparation',
                'Supervised clinical rotations and compulsory internship guidance',
                'Guest lectures and practical workshops led by healthcare professionals',
                'Communication, patient safety and professional ethics mentoring',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] text-ink">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal3D>

        <Reveal3D className="mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-teal/20 bg-mint p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-deep-teal text-amber">
                <ShieldAlert className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h2 className="text-[22px]">Safe, ragging-free campus</h2>
                <p className="mt-1 text-[16px] text-ink">
                  Ragging is banned. Report concerns to the anti-ragging committee at{' '}
                  {SITE.antiRaggingContact}.
                </p>
              </div>
            </div>
            <Link to="/anti-ragging" className="btn-secondary shrink-0">
              Anti-ragging policy
            </Link>
          </div>
        </Reveal3D>
      </section>
    </div>
  )
}
