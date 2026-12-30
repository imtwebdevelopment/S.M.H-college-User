import { CheckCircle2, Clock, Mail, MapPin, MessageCircle, Phone } from '../components/Icons'
import { useState, type FormEvent } from 'react'
import { FaqAccordion } from '../components/FaqAccordion'
import { Reveal3D } from '../components/Motion3D'
import { usePortal } from '../context/PortalContext'
import { COLLEGES, COURSES, FAQS, MESSAGES, SITE } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export function ContactPage() {
  usePageMeta(
    'Contact',
    'Send an admissions enquiry, find our Bidarahalli, Bengaluru campus address, phone, email and FAQs.'
  )
  const { notify } = usePortal()

  const [form, setForm] = useState({
    name: '',
    mobile: '',
    email: '',
    course: 'BPT',
    message: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/^\d{10}$/.test(form.mobile.replace(/\D/g, '')))
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
      nextErrors.email = 'Please enter a valid email address.'
    if (!form.message.trim()) nextErrors.message = 'Please add a short message.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitted(true)
    notify(MESSAGES.enquiryThanks, 'success')
  }

  return (
    <div className="overflow-x-clip">
      <section className="relative overflow-hidden bg-deep-teal py-10 text-white md:py-12">
        <img
          src="/images/hero-campus.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="container-smh relative z-10">
          <span className="mb-4 block h-1 w-12 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-white">Contact admissions</h1>
          <p className="mt-3 max-w-2xl text-[18px] text-mint/90">
            Have a question about courses, eligibility or admissions? Send an enquiry and our team
            will get back to you.
          </p>
        </div>
      </section>

      <section className="container-smh py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal3D>
              <div id="enquiry-form" className="card-smh scroll-mt-24 rounded-2xl p-6 md:p-8 shadow-elevated">
                <h2 className="text-[24px]">Send an enquiry</h2>
                {submitted ? (
                  <div className="animate-fade-in mt-6 rounded-xl border border-success/30 bg-success-bg p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-success" aria-hidden="true" />
                      <div>
                        <p className="font-ui text-[17px] font-medium text-deep-teal">
                          {MESSAGES.enquiryThanks}
                        </p>
                        <p className="mt-1 text-[15px] text-muted">
                          Acknowledgement recorded for <strong>{form.name}</strong> ({form.course}).
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false)
                            setForm({ name: '', mobile: '', email: '', course: 'BPT', message: '' })
                          }}
                          className="btn-secondary mt-4"
                        >
                          Send another enquiry
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="enq-name" className="form-label">
                          Name
                        </label>
                        <input
                          id="enq-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={`form-field ${errors.name ? 'form-field-error' : ''}`}
                          placeholder="Your full name"
                          autoComplete="name"
                        />
                        {errors.name && <p className="form-error">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="enq-mobile" className="form-label">
                          Mobile
                        </label>
                        <input
                          id="enq-mobile"
                          type="tel"
                          inputMode="numeric"
                          value={form.mobile}
                          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                          className={`form-field ${errors.mobile ? 'form-field-error' : ''}`}
                          placeholder="10-digit mobile number"
                          autoComplete="tel"
                        />
                        {errors.mobile && <p className="form-error">{errors.mobile}</p>}
                      </div>

                      <div>
                        <label htmlFor="enq-email" className="form-label">
                          Email
                        </label>
                        <input
                          id="enq-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className={`form-field ${errors.email ? 'form-field-error' : ''}`}
                          placeholder="you@example.com"
                          autoComplete="email"
                        />
                        {errors.email && <p className="form-error">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="enq-course" className="form-label">
                          Course of interest
                        </label>
                        <select
                          id="enq-course"
                          value={form.course}
                          onChange={(e) => setForm({ ...form, course: e.target.value })}
                          className="form-field"
                        >
                          {COURSES.map((c) => (
                            <option key={c.code} value={c.code}>
                              {c.code} — {c.collegeShort}
                            </option>
                          ))}
                          <option value="Undecided">Not sure yet</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="enq-message" className="form-label">
                        Your message
                      </label>
                      <textarea
                        id="enq-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className={`form-field py-3 ${errors.message ? 'form-field-error' : ''}`}
                        placeholder="Ask about eligibility, dates, hostel or campus visit..."
                      />
                      {errors.message && <p className="form-error">{errors.message}</p>}
                    </div>

                    <button type="submit" className="btn-primary w-full min-h-[48px]">
                      Send enquiry
                    </button>
                  </form>
                )}
              </div>
            </Reveal3D>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Reveal3D delay={0.1}>
              <div className="card-smh rounded-2xl p-6 md:p-7 space-y-5 shadow-sm">
                <h2 className="text-[22px]">Admissions desk</h2>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div className="space-y-2 text-[15px] text-ink leading-relaxed">
                    <p>
                      <strong>Primary (brochure):</strong> {SITE.address}
                    </p>
                    <p className="text-muted text-sm">
                      <strong>Listed directory address:</strong> {SITE.alternateAddress}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <div className="text-[16px] text-ink space-y-1">
                    <p>
                      <a
                        href={`tel:${SITE.primaryPhoneTel}`}
                        className="font-medium text-deep-teal hover:text-teal underline-offset-4 hover:underline"
                      >
                        {SITE.primaryPhone}
                      </a>{' '}
                      <span className="text-xs text-muted">(Main / Physiotherapy)</span>
                    </p>
                    <p>
                      <a
                        href={`tel:${SITE.secondaryPhoneTel}`}
                        className="font-medium text-deep-teal hover:text-teal underline-offset-4 hover:underline"
                      >
                        {SITE.secondaryPhone}
                      </a>{' '}
                      <span className="text-xs text-muted">(Common desk / Nursing)</span>
                    </p>
                    <p>
                      <a
                        href={`tel:${SITE.nursingPhoneTel}`}
                        className="font-medium text-deep-teal hover:text-teal underline-offset-4 hover:underline"
                      >
                        {SITE.nursingPhone}
                      </a>{' '}
                      <span className="text-xs text-muted">(Harshika School of Nursing)</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <a
                    href={SITE.emailHref}
                    className="text-[16px] font-medium text-deep-teal hover:text-teal underline-offset-4 hover:underline"
                  >
                    {SITE.emailDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                  <p className="text-[16px] text-ink">Office hours: {SITE.officeHours}</p>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2 border-t border-line">
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Horamavu+Agara+Road+Bengaluru+560043"
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    Open map
                  </a>
                </div>
              </div>
            </Reveal3D>

            <Reveal3D delay={0.16}>
              <div className="rounded-2xl border border-amber/40 bg-warning-bg p-5 text-sm text-warning">
                <p className="font-ui font-semibold">Campus confirmation note</p>
                <p className="mt-1">
                  Public directories list Horamavu Agara Road (560043) while brochures note
                  Bidarahalli / Kadahagrahara (560049). Call before visiting to confirm the exact
                  building for your course.
                </p>
              </div>
            </Reveal3D>
          </div>
        </div>

        {/* Institution-wise quick directory */}
        <Reveal3D className="mt-14">
          <h2 className="mb-5">Institution-wise contact directory</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {COLLEGES.map((c) => (
              <div key={c.slug} className="card-smh rounded-2xl p-5 shadow-sm">
                <span
                  className="inline-flex rounded-full px-2.5 py-0.5 font-ui text-[11px] font-semibold text-white"
                  style={{ backgroundColor: c.accentHex }}
                >
                  {c.courseCodes.join(' · ')}
                </span>
                <h3 className="mt-2.5 font-ui text-[16px] font-semibold text-deep-teal">
                  {c.name}
                </h3>
                <p className="mt-1 text-xs text-muted">{c.affiliation}</p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  {c.phones.map((p) => (
                    <a
                      key={p.tel}
                      href={`tel:${p.tel}`}
                      className="font-medium text-teal hover:underline"
                    >
                      {p.display}
                    </a>
                  ))}
                  <a href={`mailto:${c.email}`} className="text-deep-teal hover:underline">
                    {c.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </Reveal3D>

        <Reveal3D className="mt-14">
          <h2 className="mb-4">Frequently asked questions</h2>
          <FaqAccordion items={FAQS} />
        </Reveal3D>
      </section>
    </div>
  )
}
