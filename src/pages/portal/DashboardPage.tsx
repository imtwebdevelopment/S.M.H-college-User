import { AlertTriangle, ChevronDown, Download, RotateCcw } from '../../components/Icons'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Stepper } from '../../components/Stepper'
import { usePortal } from '../../context/PortalContext'
import { COLLEGES, COURSES, SITE } from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

export function DashboardPage() {
  usePageMeta(
    'Applicant Dashboard',
    'Track your SMH Colleges application step, next action, documents and receipts.'
  )
  const { user, isAuthenticated, setMarketingUpdates, previewStage, resetDemo } = usePortal()
  const [demoOpen, setDemoOpen] = useState(false)

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  const course = COURSES.find((c) => c.code === user.courseCode)
  const college = COLLEGES.find((c) => c.slug === user.collegeSlug)
  const returnedDocs = user.documents.filter((d) => d.status === 'Returned')
  const latestPaid = user.payments.find((p) => p.status === 'Paid')

  const currentStepNumber =
    user.status === 'Registered'
      ? 2
      : user.status === 'Submitted'
        ? 3
        : user.status === 'Fee paid'
          ? 4
          : user.status === 'Verified, token paid'
            ? 5
            : 5

  const nextAction =
    returnedDocs.length > 0
      ? {
          label: `Re-upload ${returnedDocs.length} returned document${returnedDocs.length > 1 ? 's' : ''}`,
          cta: 'Upload documents',
          to: '/documents',
        }
      : user.status === 'Registered'
        ? { label: 'Complete application form', cta: 'Continue application', to: '/application' }
        : user.status === 'Submitted'
          ? { label: 'Pay application fee', cta: 'Continue to payment', to: '/payment' }
          : user.status === 'Fee paid' && !user.docsVerified
            ? { label: 'Upload & track documents', cta: 'Open documents', to: '/documents' }
            : user.status === 'Fee paid' && user.docsVerified && !user.tokenPaid
              ? { label: 'Pay token fee', cta: 'Pay token fee', to: '/payment' }
              : user.status === 'Verified, token paid'
                ? {
                    label: 'Awaiting admission letter',
                    cta: 'View admission status',
                    to: '/admission-letter',
                  }
                : {
                    label: 'Download admission letter',
                    cta: 'Download letter',
                    to: '/admission-letter',
                  }

  return (
    <div className="animate-fade-in space-y-6">
      {/* Greeting & status header */}
      <div className="card-smh p-6 md:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-ui text-xs font-medium uppercase tracking-wider text-muted">
              Applicant dashboard · {user.applicationId}
            </p>
            <h1 className="mt-1 font-serif text-[26px] md:text-[32px]">
              Welcome, {user.fullName}
            </h1>
          </div>
          <span className="inline-flex items-center rounded-full bg-mint px-3.5 py-1.5 font-ui text-xs font-semibold text-deep-teal">
            Status: {user.status}
          </span>
        </div>

        {/* Five-step tracker matching p. 13 wireframe */}
        <div className="mt-6 border-t border-line pt-6">
          <Stepper currentStep={currentStepNumber} highlightCurrent />
        </div>
      </div>

      {/* Returned documents alert */}
      {returnedDocs.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-danger/35 bg-danger-bg p-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-danger" aria-hidden="true" />
            <div>
              <p className="font-ui text-[15px] font-semibold text-danger">
                Action needed: document returned
              </p>
              <ul className="mt-1 space-y-1 text-sm text-ink">
                {returnedDocs.map((doc) => (
                  <li key={doc.id}>
                    <strong>{doc.label}:</strong> {doc.returnReason}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link to="/documents" className="btn-secondary shrink-0">
            Re-upload now
          </Link>
        </div>
      )}

      {/* Three summary cards matching p. 13 wireframe */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card-smh p-5">
          <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
          <p className="font-ui text-xs font-medium text-muted">Next action</p>
          <p className="mt-1 font-ui text-[16px] font-medium text-deep-teal leading-snug">
            {nextAction.label}
          </p>
        </div>

        <div className="card-smh p-5">
          <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
          <p className="font-ui text-xs font-medium text-muted">Your course</p>
          <p className="mt-1 font-ui text-[16px] font-medium text-deep-teal leading-snug">
            {course ? `${course.code} — ${course.collegeShort}` : user.courseCode}
          </p>
          <p className="mt-0.5 text-xs text-muted">{college?.name}</p>
        </div>

        <div className="card-smh p-5">
          <span className="mb-3 block h-1.5 w-10 rounded-full bg-amber" aria-hidden="true" />
          <p className="font-ui text-xs font-medium text-muted">Need help?</p>
          <p className="mt-1 font-ui text-[15px] font-medium text-deep-teal leading-snug">
            <a href={SITE.phoneHref} className="hover:text-teal hover:underline">
              {SITE.primaryPhone}
            </a>
          </p>
          <p className="mt-0.5 text-xs text-muted">
            <a href={SITE.emailHref} className="hover:text-teal hover:underline">
              {SITE.emailDisplay}
            </a>
          </p>
        </div>
      </div>

      {/* Primary action row matching p. 13 wireframe */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Link to={nextAction.to} className="btn-primary w-full min-h-[48px]">
          {nextAction.cta}
        </Link>
        <Link to="/payment" className="btn-secondary w-full min-h-[48px]">
          <Download className="h-4 w-4" aria-hidden="true" />
          {latestPaid ? 'Download receipt' : 'View fee summary'}
        </Link>
      </div>

      {/* Five-step summary table (p. 13) */}
      <div className="card-smh overflow-hidden">
        <div className="border-b border-line px-6 py-4">
          <h2 className="font-ui text-[17px] font-semibold text-deep-teal">
            Your admission timeline
          </h2>
        </div>
        <div className="divide-y divide-line">
          {[
            { label: '1. Register', detail: 'Account and consent', status: 'Registered', to: '/dashboard' },
            { label: '2. Apply', detail: 'Personal, academic, course & declaration', status: user.status === 'Registered' ? 'Pending' : 'Submitted', to: '/application' },
            { label: '3. Pay fee', detail: 'Application fee and receipt', status: user.applicationFeePaid ? 'Fee paid' : 'Pending', to: '/payment' },
            { label: '4. Verify and token fee', detail: 'Upload documents & pay token after approval', status: user.tokenPaid ? 'Verified, token paid' : returnedDocs.length ? 'Returned' : user.docsVerified ? 'Ready for token' : 'Pending', to: '/documents' },
            { label: '5. Admission', detail: 'Confirmation, reporting date & joining instructions', status: user.status === 'Admitted' ? 'Admitted' : 'Pending', to: '/admission-letter' },
          ].map((row) => (
            <div key={row.label} className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5">
              <div>
                <p className="font-ui text-[15px] font-medium text-deep-teal">{row.label}</p>
                <p className="text-sm text-muted">{row.detail}</p>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-2.5 py-0.5 font-ui text-xs font-medium ${
                    row.status === 'Returned'
                      ? 'bg-danger-bg text-danger'
                      : row.status === 'Pending'
                        ? 'bg-off-white text-muted'
                        : 'bg-success-bg text-success'
                  }`}
                >
                  {row.status}
                </span>
                <Link to={row.to} className="font-ui text-sm font-medium text-teal hover:underline underline-offset-4">
                  Open
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optional updates withdrawal (p. 11 consent rule) */}
      <div className="card-smh p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-ui text-[15px] font-medium text-deep-teal">
            Admission updates preference
          </p>
          <p className="text-sm text-muted">
            Optional SMS, email, WhatsApp and RCS notifications. You can withdraw anytime.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 cursor-pointer font-ui text-sm font-medium text-deep-teal">
          <input
            type="checkbox"
            checked={user.marketingUpdates}
            onChange={(e) => setMarketingUpdates(e.target.checked)}
            className="h-4 w-4 accent-teal"
          />
          {user.marketingUpdates ? 'Enabled' : 'Off'}
        </label>
      </div>

      {/* Collapsible demo preview helper for reviewing all 5 portal states */}
      <div className="rounded-xl border border-dashed border-line bg-white/80">
        <button
          type="button"
          onClick={() => setDemoOpen((o) => !o)}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left font-ui text-sm font-medium text-muted hover:text-deep-teal"
        >
          <span>Preview all portal stages (demo review helper)</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${demoOpen ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>
        {demoOpen && (
          <div className="animate-fade-in border-t border-line px-5 py-4 space-y-3">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  'Registered',
                  'Submitted',
                  'Fee paid',
                  'Returned doc',
                  'Verified ready',
                  'Verified, token paid',
                  'Admitted',
                ] as const
              ).map((stage) => (
                <button
                  key={stage}
                  type="button"
                  onClick={() => previewStage(stage)}
                  className="rounded-lg border border-line bg-off-white px-3 py-1.5 font-ui text-xs font-medium text-deep-teal hover:bg-mint"
                >
                  {stage}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 text-xs font-ui font-medium text-danger hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear demo account data
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
