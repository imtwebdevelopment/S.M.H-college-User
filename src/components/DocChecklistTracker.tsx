import { useEffect, useState } from 'react'
import { DOCUMENTS_LIST } from '../data/siteData'
import { CheckCircle2, Info } from './Icons'

const CHECKLIST_KEY = 'smh_doc_checklist_v1'

const OUT_OF_STATE_GUIDANCE = [
  {
    title: 'Karnataka State Students',
    items: [
      'SSLC / 10th and 2nd PUC marks cards',
      'Transfer Certificate (TC) from last attended institution',
      'KCET allotment order (if applying via KEA counselling)',
      'Valid caste / income / domicile certificate (if claiming reservation)',
      'Medical fitness certificate and passport-size photographs',
    ],
  },
  {
    title: 'Non-Karnataka / CBSE / ICSE / Other Boards',
    items: [
      '10th and 12th marks cards from a recognised board',
      'Original Migration Certificate (mandatory for non-Karnataka boards)',
      'RGUHS / Board Eligibility Certificate guidance provided after admission verification',
      'Aadhaar / valid government photo ID proof',
      'Medical fitness certificate and recent colour photographs',
    ],
  },
]

/** Interactive document readiness checklist + Karnataka vs Non-Karnataka compliance tabs */
export function DocChecklistTracker() {
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(CHECKLIST_KEY)
      return raw ? (JSON.parse(raw) as string[]) : []
    } catch {
      return []
    }
  })
  const [studentType, setStudentType] = useState<'ka' | 'non-ka'>('ka')

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedIds))
    } catch {
      // Ignore storage errors
    }
  }, [checkedIds])

  const toggle = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const pct = Math.round((checkedIds.length / DOCUMENTS_LIST.length) * 100)
  const guide = studentType === 'ka' ? OUT_OF_STATE_GUIDANCE[0] : OUT_OF_STATE_GUIDANCE[1]

  return (
    <div className="space-y-6">
      {/* Interactive readiness tracker */}
      <div className="card-smh rounded-2xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-ui text-sm font-semibold text-deep-teal">
            Interactive readiness tracker
          </p>
          <span className="rounded-full bg-mint px-3 py-0.5 font-ui text-xs font-semibold text-teal">
            {checkedIds.length} of {DOCUMENTS_LIST.length} ready ({pct}%)
          </span>
        </div>

        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-line">
          <div
            className="h-full rounded-full bg-gradient-to-r from-teal to-amber transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ul className="mt-4 space-y-2.5">
          {DOCUMENTS_LIST.map((doc) => {
            const done = checkedIds.includes(doc.id)
            return (
              <li key={doc.id}>
                <label className="flex items-start gap-3 rounded-xl border border-line/70 bg-off-white/60 px-3.5 py-2.5 cursor-pointer transition-colors hover:bg-mint-soft">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggle(doc.id)}
                    className="mt-1 h-4 w-4 accent-teal shrink-0"
                  />
                  <span
                    className={`text-[15px] ${
                      done ? 'text-muted line-through' : 'text-ink'
                    }`}
                  >
                    {doc.label}
                    {!doc.required && (
                      <span className="ml-1.5 text-xs text-muted no-underline">(if applicable)</span>
                    )}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Karnataka vs Non-Karnataka compliance guidance (inspired by MVM admission workflow) */}
      <div className="rounded-2xl border border-line bg-mint-soft/80 p-5 sm:p-6">
        <div className="flex items-center gap-2 text-deep-teal">
          <Info className="h-5 w-5 text-teal shrink-0" aria-hidden="true" />
          <h3 className="font-ui text-[16px] font-semibold">
            Compliance guide by student category
          </h3>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setStudentType('ka')}
            className={`rounded-lg px-3.5 py-2 font-ui text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              studentType === 'ka'
                ? 'bg-deep-teal text-white'
                : 'bg-white border border-line text-deep-teal hover:bg-mint'
            }`}
          >
            Karnataka Students
          </button>
          <button
            type="button"
            onClick={() => setStudentType('non-ka')}
            className={`rounded-lg px-3.5 py-2 font-ui text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              studentType === 'non-ka'
                ? 'bg-deep-teal text-white'
                : 'bg-white border border-line text-deep-teal hover:bg-mint'
            }`}
          >
            Non-Karnataka / CBSE / Other States
          </button>
        </div>

        <div className="mt-4 rounded-xl bg-white p-4 border border-line">
          <p className="font-ui text-sm font-semibold text-deep-teal">{guide.title}</p>
          <ul className="mt-2.5 space-y-2">
            {guide.items.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-ink">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
