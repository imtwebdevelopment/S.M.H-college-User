import { useState, type FormEvent } from 'react'
import { COURSES, SITE, STATES_CITIES } from '../data/siteData'
import { CheckCircle2, MessageCircle, Phone } from './Icons'

/** Inline zero-friction admission enquiry bar inspired by MVM Institute's landing flow */
export function InlineEnquiryStrip() {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [stateName, setStateName] = useState('Karnataka')
  const [course, setCourse] = useState('BPT')
  const [error, setError] = useState('')
  const [refId, setRefId] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter your name.')
      return
    }
    const digits = mobile.replace(/\D/g, '')
    if (!/^\d{10}$/.test(digits)) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }
    setError('')
    const id = `ENQ-${Math.floor(10000 + Math.random() * 90000)}`
    try {
      const existing = JSON.parse(localStorage.getItem('smh_enquiries_v1') || '[]')
      existing.unshift({
        id,
        name: name.trim(),
        mobile: digits,
        state: stateName,
        course,
        at: new Date().toISOString(),
      })
      localStorage.setItem('smh_enquiries_v1', JSON.stringify(existing.slice(0, 20)))
    } catch {
      // Ignore storage errors
    }
    setRefId(id)
  }

  return (
    <div className="rounded-3xl bg-gradient-to-br from-deep-teal via-teal to-deep-teal p-5 sm:p-7 md:p-8 text-white shadow-elevated">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-amber">
            Quick Admission Enquiry · {SITE.sessionLabel}
          </p>
          <h2 className="mt-1 font-serif text-[24px] sm:text-[28px] font-normal text-white">
            Get course, fee &amp; eligibility details
          </h2>
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-ui text-mint/90">
          <a href={SITE.phoneHref} className="inline-flex items-center gap-1.5 hover:text-amber">
            <Phone className="h-4 w-4 text-amber" aria-hidden="true" />
            {SITE.primaryPhone}
          </a>
          <a
            href={SITE.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-amber"
          >
            <MessageCircle className="h-4 w-4 text-amber" aria-hidden="true" />
            WhatsApp desk
          </a>
        </div>
      </div>

      {refId ? (
        <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-white/20 bg-white/10 p-5 sm:flex-row sm:items-center sm:justify-between backdrop-blur-sm">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-amber" aria-hidden="true" />
            <div>
              <p className="font-ui text-[15px] font-semibold text-white">
                Enquiry received — Reference ID: {refId}
              </p>
              <p className="mt-0.5 text-sm text-mint/85">
                Our admissions team will contact <strong>{name}</strong> on +91{' '}
                {mobile.replace(/\D/g, '')} for <strong>{course}</strong>.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setRefId(null)
              setName('')
              setMobile('')
            }}
            className="btn-secondary-light shrink-0 min-h-[40px] py-1.5 text-sm"
          >
            New enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-3">
              <label htmlFor="ie-name" className="mb-1 block font-ui text-xs font-medium text-mint/90">
                Full name
              </label>
              <input
                id="ie-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Student name"
                className="form-field min-h-[44px] py-2 text-sm"
              />
            </div>

            <div className="lg:col-span-3">
              <label htmlFor="ie-mobile" className="mb-1 block font-ui text-xs font-medium text-mint/90">
                Mobile number (+91)
              </label>
              <input
                id="ie-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={mobile}
                onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                placeholder="10-digit mobile"
                className="form-field min-h-[44px] py-2 text-sm"
              />
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="ie-state" className="mb-1 block font-ui text-xs font-medium text-mint/90">
                State
              </label>
              <select
                id="ie-state"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
                className="form-field min-h-[44px] py-2 text-sm"
              >
                {Object.keys(STATES_CITIES).map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2">
              <label htmlFor="ie-course" className="mb-1 block font-ui text-xs font-medium text-mint/90">
                Course
              </label>
              <select
                id="ie-course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="form-field min-h-[44px] py-2 text-sm"
              >
                {COURSES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-2">
              <button type="submit" className="btn-primary w-full min-h-[44px] py-2 text-sm">
                Enquire now
              </button>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-2.5 text-sm font-medium text-amber">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  )
}
