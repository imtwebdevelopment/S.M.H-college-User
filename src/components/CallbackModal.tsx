import { AnimatePresence, motion } from 'framer-motion'
import { useState, type FormEvent } from 'react'
import { COURSES, SITE, STATES_CITIES } from '../data/siteData'
import { CheckCircle2, Phone, X } from './Icons'

export function CallbackModal({
  open,
  onClose,
  defaultCourse = 'BPT',
}: {
  open: boolean
  onClose: () => void
  defaultCourse?: string
}) {
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
  const [stateName, setStateName] = useState('Karnataka')
  const [course, setCourse] = useState(defaultCourse)
  const [error, setError] = useState('')
  const [refId, setRefId] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter your full name.')
      return
    }
    const digits = mobile.replace(/\D/g, '')
    if (!/^\d{10}$/.test(digits)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    setError('')
    const id = `ENQ-${Math.floor(10000 + Math.random() * 90000)}`
    try {
      const existing = JSON.parse(localStorage.getItem('smh_enquiries_v1') || '[]')
      existing.unshift({ id, name: name.trim(), mobile: digits, state: stateName, course, at: new Date().toISOString() })
      localStorage.setItem('smh_enquiries_v1', JSON.stringify(existing.slice(0, 20)))
    } catch {
      // Ignore storage errors
    }
    setRefId(id)
  }

  const handleClose = () => {
    setError('')
    setRefId(null)
    setName('')
    setMobile('')
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="callback-modal-title"
          className="no-print fixed inset-0 z-[70] flex items-center justify-center bg-deep-teal/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="bg-deep-teal px-6 py-5 text-white flex items-center justify-between gap-3">
              <div>
                <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-amber">
                  Admissions Call-Back
                </p>
                <h2 id="callback-modal-title" className="font-serif text-[22px] text-white font-normal">
                  Request a free counselling call
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close call-back form"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              {refId ? (
                <div className="text-center space-y-3 py-3">
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-success-bg text-success">
                    <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <p className="font-serif text-[22px] font-semibold text-deep-teal">
                    Call-back requested
                  </p>
                  <p className="text-sm text-muted">
                    Thank you, <strong>{name}</strong>. Your reference ID is{' '}
                    <strong className="text-deep-teal">{refId}</strong>. Our admissions desk will
                    reach out on <strong>+91 {mobile.replace(/\D/g, '')}</strong>.
                  </p>
                  <p className="text-xs text-muted pt-1">
                    Or call directly:{' '}
                    <a href={SITE.phoneHref} className="font-semibold text-teal underline">
                      {SITE.primaryPhone}
                    </a>
                  </p>
                  <button type="button" onClick={handleClose} className="btn-primary w-full mt-2">
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="cb-name" className="form-label">
                      Student name
                    </label>
                    <input
                      id="cb-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="form-field"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="cb-mobile" className="form-label">
                      Mobile number (+91)
                    </label>
                    <input
                      id="cb-mobile"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                      className="form-field"
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="cb-state" className="form-label">
                        State
                      </label>
                      <select
                        id="cb-state"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="form-field"
                      >
                        {Object.keys(STATES_CITIES).map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cb-course" className="form-label">
                        Course interest
                      </label>
                      <select
                        id="cb-course"
                        value={course}
                        onChange={(e) => setCourse(e.target.value)}
                        className="form-field"
                      >
                        {COURSES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.code}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {error && <p className="form-error">{error}</p>}

                  <button type="submit" className="btn-primary w-full min-h-[48px]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    Request Call-Back
                  </button>
                  <p className="text-center text-[11px] text-muted">
                    Saved locally in demo mode. Direct line:{' '}
                    <a href={SITE.phoneHref} className="font-semibold text-teal hover:underline">
                      {SITE.primaryPhone}
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
