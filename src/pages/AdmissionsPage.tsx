import { CalendarDays, CheckSquare, ClipboardList, FileText } from '../components/Icons'
import { Link } from 'react-router-dom'
import { FaqAccordion } from '../components/FaqAccordion'
import { Reveal3D, ScrollTilt3D } from '../components/Motion3D'
import { Stepper } from '../components/Stepper'
import {
  ADMISSION_STEPS,
  DOCUMENTS_LIST,
  FAQS,
  IMPORTANT_DATES_FEES,
} from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export function AdmissionsPage() {
  usePageMeta(
    'Admissions',
    'How to apply to SMH Colleges, eligibility overview, documents checklist, important dates and fees.'
  )

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src="/images/library.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="container-smh relative z-10">
          <span className="mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-white">Admissions</h1>
          <p className="mt-3 max-w-2xl text-[18px] text-mint/90">
            Clear steps, document checklist and key dates for the 2027–28 session.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/apply" className="btn-primary px-6">
              Start application
            </Link>
            <Link to="/login" className="btn-secondary-light backdrop-blur-sm">
              Already registered? Log in
            </Link>
          </div>
        </div>
      </section>

      <section className="container-smh py-8 md:py-12">
        <ScrollTilt3D tiltRange={7} yRange={20}>
          <div className="card-smh rounded-3xl p-6 md:p-8 shadow-elevated">
            <Stepper currentStep={2} highlightCurrent />
            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
              <a
                href="#how-to-apply"
                className="rounded-2xl border border-line bg-off-white p-5 transition-all hover:border-teal hover:-translate-y-0.5"
              >
                <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <div className="flex items-center gap-2 font-ui text-[16px] font-semibold text-deep-teal">
                  <ClipboardList className="h-4 w-4 text-teal" aria-hidden="true" />
                  Eligibility
                </div>
                <p className="mt-1 text-sm text-muted">By course &amp; session notice</p>
              </a>
              <a
                href="#documents"
                className="rounded-2xl border border-line bg-off-white p-5 transition-all hover:border-teal hover:-translate-y-0.5"
              >
                <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <div className="flex items-center gap-2 font-ui text-[16px] font-semibold text-deep-teal">
                  <FileText className="h-4 w-4 text-teal" aria-hidden="true" />
                  Documents
                </div>
                <p className="mt-1 text-sm text-muted">Checklist to keep ready</p>
              </a>
              <a
                href="#dates-fees"
                className="rounded-2xl border border-line bg-off-white p-5 transition-all hover:border-teal hover:-translate-y-0.5"
              >
                <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
                <div className="flex items-center gap-2 font-ui text-[16px] font-semibold text-deep-teal">
                  <CalendarDays className="h-4 w-4 text-teal" aria-hidden="true" />
                  Dates and fees
                </div>
                <p className="mt-1 text-sm text-muted">Session schedule &amp; fees</p>
              </a>
            </div>
          </div>
        </ScrollTilt3D>

        <div id="how-to-apply" className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal3D>
              <h2>How to apply</h2>
              <ol className="mt-5 space-y-3.5">
                {ADMISSION_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4 shadow-sm"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-deep-teal font-ui text-sm font-semibold text-white">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-ui text-[16px] font-semibold text-deep-teal">
                        {step.title}
                      </h3>
                      <p className="mt-0.5 text-[15px] text-muted">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal3D>
          </div>

          <div id="documents" className="lg:col-span-6">
            <Reveal3D delay={0.1}>
              <h2>Documents to keep ready</h2>
              <div className="mt-5 card-smh rounded-2xl p-6 shadow-sm">
                <p className="mb-4 text-sm text-muted">
                  Scanned copies in PDF or JPG format, up to [2] MB each.
                </p>
                <ul className="space-y-3">
                  {DOCUMENTS_LIST.map((doc) => (
                    <li key={doc.id} className="flex items-start gap-3">
                      <CheckSquare
                        className="mt-0.5 h-5 w-5 shrink-0 text-teal"
                        aria-hidden="true"
                      />
                      <span className="text-[16px] text-ink">
                        {doc.label}
                        {!doc.required && (
                          <span className="ml-1.5 text-sm text-muted">(if applicable)</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    to="/courses"
                    className="font-ui text-sm font-semibold text-teal hover:underline underline-offset-4"
                  >
                    Check eligibility by course →
                  </Link>
                </div>
              </div>
            </Reveal3D>
          </div>
        </div>

        <Reveal3D className="mt-14">
          <div id="dates-fees">
            <h2>Important dates and fees</h2>
            {/* Mobile stacked cards — zero horizontal scrollbar */}
            <div className="mt-4 space-y-3 md:hidden">
              {IMPORTANT_DATES_FEES.map((row) => (
                <div key={row.item} className="card-smh rounded-xl p-4 shadow-sm">
                  <p className="font-ui text-xs font-semibold uppercase tracking-wide text-teal">
                    {row.item}
                  </p>
                  <p className="mt-1 text-[15px] font-medium text-deep-teal">{row.detail}</p>
                </div>
              ))}
            </div>
            {/* Desktop table */}
            <div className="mt-4 hidden md:block overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-deep-teal text-white font-ui text-sm font-medium">
                    <th className="px-5 py-4">Item</th>
                    <th className="px-5 py-4">Detail</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-[15px]">
                  {IMPORTANT_DATES_FEES.map((row, idx) => (
                    <tr key={row.item} className={idx % 2 === 1 ? 'bg-off-white' : 'bg-white'}>
                      <td className="px-5 py-4 font-semibold text-deep-teal">{row.item}</td>
                      <td className="px-5 py-4 text-ink">{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal3D>

        <Reveal3D className="mt-14">
          <h2 className="mb-4">Admissions FAQs</h2>
          <FaqAccordion items={FAQS} />
        </Reveal3D>
      </section>
    </div>
  )
}
