import { CheckCircle2, Printer, RefreshCw, ShieldCheck } from '../../components/Icons'
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { Stepper } from '../../components/Stepper'
import { usePortal } from '../../context/PortalContext'
import { COURSES, MESSAGES } from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

export function PaymentPage() {
  usePageMeta('Fee Payment & Receipts', 'Pay application or token fee and download receipts.')
  const { user, isAuthenticated, recordPayment, notify } = usePortal()
  const [lastFailed, setLastFailed] = useState(false)

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  const course = COURSES.find((c) => c.code === user.courseCode)
  const canPayToken = user.applicationFeePaid && user.docsVerified && !user.tokenPaid

  const handlePay = (kind: 'Application fee' | 'Token fee', outcome: 'Paid' | 'Failed') => {
    const rec = recordPayment(kind, outcome)
    if (rec?.status === 'Failed') {
      setLastFailed(true)
    } else {
      setLastFailed(false)
    }
  }

  const handleCheckStatus = () => {
    setLastFailed(false)
    notify(
      user.payments.length > 0
        ? `Latest payment status: ${user.payments[0].status} (${user.payments[0].reference})`
        : 'No pending gateway transactions found.',
      'info'
    )
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="no-print card-smh p-6">
        <Stepper currentStep={user.tokenPaid ? 5 : user.applicationFeePaid ? 4 : 3} highlightCurrent />
      </div>

      {/* Fee summary */}
      <div className="no-print card-smh p-6 md:p-8 space-y-5">
        <div>
          <span className="mb-3 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-[26px] md:text-[32px]">
            {canPayToken ? 'Token fee payment' : 'Step 3: Pay application fee'}
          </h1>
          <p className="mt-1 text-[15px] text-muted">
            Payments in production are confirmed server-side by the approved payment gateway.
          </p>
        </div>

        <div className="rounded-xl border border-line bg-off-white p-5 space-y-2.5 text-[15px]">
          <div className="flex justify-between gap-4">
            <span className="text-muted">Applicant</span>
            <span className="font-medium text-deep-teal">{user.fullName}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted">Application ID</span>
            <span className="font-medium text-deep-teal">{user.applicationId}</span>
          </div>
          <div className="flex justify-between gap-4">
            <span className="text-muted">Course</span>
            <span className="font-medium text-deep-teal">
              {course ? `${course.code} — ${course.collegeShort}` : user.courseCode}
            </span>
          </div>
          <div className="flex justify-between gap-4 border-t border-line pt-2.5">
            <span className="font-ui font-medium text-deep-teal">
              {canPayToken ? 'Token fee' : 'Application fee'}
            </span>
            <span className="font-ui font-semibold text-deep-teal">
              {canPayToken ? course?.tokenFee || '[token amount]' : course?.applicationFee || '[amount]'}
            </span>
          </div>
        </div>

        {/* Refund note (p. 13) */}
        <div className="flex items-start gap-2.5 rounded-lg border border-amber/35 bg-warning-bg px-4 py-3 text-sm text-warning">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>
            <strong>Refund note:</strong> [State the refund policy.] Review the{' '}
            <Link to="/refunds" className="underline font-medium">
              Refund policy
            </Link>{' '}
            before paying.
          </p>
        </div>

        {lastFailed && (
          <div role="alert" className="rounded-xl border border-danger/35 bg-danger-bg p-4 text-sm text-danger font-medium">
            {MESSAGES.paymentFailed}
          </div>
        )}

        {/* Pay actions */}
        {!user.applicationFeePaid ? (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handlePay('Application fee', 'Paid')}
              className="btn-primary min-h-[48px] flex-1"
            >
              Pay now (demo success)
            </button>
            <button
              type="button"
              onClick={() => handlePay('Application fee', 'Failed')}
              className="btn-secondary min-h-[48px]"
            >
              Simulate failed
            </button>
            <button
              type="button"
              onClick={handleCheckStatus}
              className="btn-secondary min-h-[48px]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Check status
            </button>
          </div>
        ) : canPayToken ? (
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handlePay('Token fee', 'Paid')}
              className="btn-primary min-h-[48px] flex-1"
            >
              Pay token fee (demo success)
            </button>
            <button
              type="button"
              onClick={handleCheckStatus}
              className="btn-secondary min-h-[48px]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Check status
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-success/30 bg-success-bg p-4">
            <div className="flex items-center gap-2.5 text-success font-medium">
              <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>
                {user.tokenPaid
                  ? 'Application fee and token fee paid.'
                  : 'Application fee paid. Next: upload and verify documents.'}
              </span>
            </div>
            <Link
              to={user.tokenPaid ? '/admission-letter' : '/documents'}
              className="btn-secondary"
            >
              {user.tokenPaid ? 'View admission letter' : 'Go to documents'}
            </Link>
          </div>
        )}
      </div>

      {/* Printable receipt list */}
      <div className="card-smh print-sheet p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-ui text-[18px] font-semibold text-deep-teal">Payment receipts</h2>
          {user.payments.length > 0 && (
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print btn-secondary min-h-[40px] py-2"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save PDF
            </button>
          )}
        </div>

        {user.payments.length === 0 ? (
          <p className="mt-4 text-[15px] text-muted">
            No payment receipts yet. Once a payment succeeds, your downloadable receipt appears here.
          </p>
        ) : (
          <>
            {/* Mobile stacked receipt cards */}
            <div className="mt-4 space-y-3 md:hidden">
              {user.payments.map((p) => (
                <div key={p.id} className="rounded-xl border border-line bg-off-white p-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-ui font-semibold text-deep-teal">{p.id}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-ui text-xs font-medium ${
                        p.status === 'Paid'
                          ? 'bg-success-bg text-success'
                          : 'bg-danger-bg text-danger'
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <p className="text-ink">{p.kind} · <strong>{p.amount}</strong></p>
                  <p className="text-xs text-muted">Date: {p.date}</p>
                </div>
              ))}
            </div>
            {/* Desktop receipt table */}
            <div className="mt-4 hidden md:block overflow-hidden rounded-xl border border-line">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-deep-teal text-white font-ui text-sm font-medium">
                    <th className="px-4 py-3">Receipt ID</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {user.payments.map((p, i) => (
                    <tr key={p.id} className={i % 2 === 1 ? 'bg-off-white' : 'bg-white'}>
                      <td className="px-4 py-3 font-medium text-deep-teal">{p.id}</td>
                      <td className="px-4 py-3">{p.kind}</td>
                      <td className="px-4 py-3">{p.amount}</td>
                      <td className="px-4 py-3">{p.date}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-ui text-xs font-medium ${
                            p.status === 'Paid'
                              ? 'bg-success-bg text-success'
                              : 'bg-danger-bg text-danger'
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
