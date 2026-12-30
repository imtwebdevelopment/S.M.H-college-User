import { CheckCircle2, Clock, Download, Printer } from '../../components/Icons'
import { Link, Navigate } from 'react-router-dom'
import { Logo } from '../../components/Logo'
import { Stepper } from '../../components/Stepper'
import { usePortal } from '../../context/PortalContext'
import { COLLEGES, COURSES, MESSAGES, SITE } from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

export function AdmissionLetterPage() {
  usePageMeta(
    'Admission Letter',
    'View and download your SMH Colleges provisional admission confirmation letter.'
  )
  const { user, isAuthenticated } = usePortal()

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  const course = COURSES.find((c) => c.code === user.courseCode)
  const college = COLLEGES.find((c) => c.slug === user.collegeSlug)
  const isAdmitted = user.status === 'Admitted'

  return (
    <div className="animate-fade-in space-y-6">
      <div className="no-print card-smh p-6">
        <Stepper currentStep={5} highlightCurrent />
      </div>

      {!isAdmitted ? (
        <div className="card-smh p-6 md:p-10 text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-mint text-teal">
            <Clock className="h-6 w-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-serif text-[26px] md:text-[32px]">
            Admission letter not issued yet
          </h1>
          <p className="mx-auto mt-2 max-w-md text-[16px] text-muted">
            Complete application submission, application fee, document verification and token fee
            payment. Once confirmed, your letter appears here for download.
          </p>
          <p className="mt-3 text-sm text-muted">
            Current status: <strong className="text-deep-teal">{user.status}</strong>
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard" className="btn-primary">
              Back to dashboard
            </Link>
            <Link to="/documents" className="btn-secondary">
              Check documents
            </Link>
          </div>
          <p className="mt-6 text-xs text-muted">
            Tip: Use &ldquo;Preview all portal stages&rdquo; on the Dashboard to preview the
            Admitted letter state.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="no-print rounded-xl border border-success/30 bg-success-bg p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-success font-medium">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{MESSAGES.admitted}</span>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Download letter
            </button>
          </div>

          {/* Printable admission letter sheet */}
          <article className="card-smh print-sheet p-8 md:p-12 space-y-6 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b-2 border-deep-teal pb-6">
              <div>
                <Logo />
                <p className="mt-2 max-w-sm text-sm text-muted">{SITE.address}</p>
              </div>
              <div className="text-left sm:text-right text-sm">
                <p className="font-ui font-semibold text-deep-teal">Provisional Admission Letter</p>
                <p className="text-muted">Ref: {user.applicationId}</p>
                <p className="text-muted">Session: {SITE.sessionLabel}</p>
                <p className="text-muted">[DRAFT SAMPLE — NOT AN OFFICIAL ORDER]</p>
              </div>
            </div>

            <div className="space-y-4 text-[16px] leading-relaxed text-ink">
              <p>
                Dear <strong>{user.fullName}</strong>,
              </p>
              <p>
                We are pleased to confirm your provisional admission to{' '}
                <strong>{college?.name}</strong> for the programme below, subject to original
                document verification and applicable university, state government and council
                approvals.
              </p>
            </div>

            <div className="rounded-xl border border-line bg-off-white p-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-[15px]">
              <div>
                <span className="text-xs font-ui text-muted uppercase">Course</span>
                <p className="font-medium text-deep-teal">{course?.name || user.courseCode}</p>
              </div>
              <div>
                <span className="text-xs font-ui text-muted uppercase">Reporting date</span>
                <p className="font-medium text-deep-teal">{user.reportingDate}</p>
              </div>
              <div>
                <span className="text-xs font-ui text-muted uppercase">Registered mobile</span>
                <p className="font-medium text-deep-teal">+91 {user.mobile}</p>
              </div>
              <div>
                <span className="text-xs font-ui text-muted uppercase">Status</span>
                <p className="font-medium text-success">Admitted (Provisional)</p>
              </div>
            </div>

            <div>
              <h2 className="font-ui text-[16px] font-semibold text-deep-teal">
                Joining instructions
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-[15px] text-ink list-disc pl-5">
                <li>Carry original SSLC/10th, PUC/12th (or degree for MPT) marks cards.</li>
                <li>Bring transfer, migration, medical fitness certificate and photo ID.</li>
                <li>Carry copies of your application and token fee payment receipts.</li>
                <li>Report to the admissions office during office hours: {SITE.officeHours}.</li>
              </ul>
            </div>

            <div className="border-t border-line pt-6 flex flex-wrap items-end justify-between gap-4 text-sm text-muted">
              <div>
                <p className="font-ui font-medium text-deep-teal">Admissions Office</p>
                <p>{SITE.brandName} · {SITE.shortAddress}</p>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-1.5 font-ui text-sm font-medium text-teal hover:underline"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Save as PDF via print
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  )
}
