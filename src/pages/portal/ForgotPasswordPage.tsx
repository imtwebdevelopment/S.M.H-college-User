import { CheckCircle2 } from '../../components/Icons'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { usePortal } from '../../context/PortalContext'
import { MESSAGES } from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

const DEMO_OTP = '123456'

export function ForgotPasswordPage() {
  usePageMeta(
    'Recover password — Applicant Portal',
    'Reset your SMH Colleges applicant portal password using OTP verification.'
  )
  const { notify, resetPassword } = usePortal()

  const [step, setStep] = useState<'request' | 'reset' | 'done'>('request')
  const [identifier, setIdentifier] = useState('')
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')

  const handleRequest = (e: FormEvent) => {
    e.preventDefault()
    if (!identifier.trim()) {
      setError('Enter your registered email or mobile number.')
      return
    }
    setError('')
    setStep('reset')
    // Non-enumerating message exact to p. 12
    notify(`${MESSAGES.forgotNeutral} (demo code: ${DEMO_OTP})`, 'info')
  }

  const handleReset = async (e: FormEvent) => {
    e.preventDefault()
    if (otp.trim() !== DEMO_OTP) {
      setError(MESSAGES.wrongOtp)
      return
    }
    if (newPassword.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    setError('')
    await resetPassword(identifier, newPassword)
    setStep('done')
    notify('Password updated. You can now log in.', 'success')
  }

  return (
    <div className="animate-fade-in mx-auto max-w-lg">
      <div className="card-smh p-6 md:p-8">
        <span className="mb-3 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
        <h1 className="font-serif text-[28px] md:text-[32px]">Forgot password</h1>

        {step === 'request' && (
          <form onSubmit={handleRequest} noValidate className="mt-5 space-y-5">
            <p className="text-[15px] text-muted">
              Enter your registered mobile number or email. We&apos;ll send a verification code so
              you can set a new password.
            </p>
            <div>
              <label htmlFor="fp-id" className="form-label">
                Registered mobile or email
              </label>
              <input
                id="fp-id"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="form-field"
                placeholder="you@example.com or 9876543210"
              />
              {error && <p className="form-error">{error}</p>}
            </div>
            <button type="submit" className="btn-primary w-full min-h-[48px]">
              Send verification code
            </button>
            <div className="text-center">
              <Link to="/login" className="font-ui text-sm font-medium text-teal hover:underline underline-offset-4">
                Back to log in
              </Link>
            </div>
          </form>
        )}

        {step === 'reset' && (
          <form onSubmit={handleReset} noValidate className="animate-fade-in mt-5 space-y-5">
            <p className="rounded-lg border border-line bg-mint-soft px-4 py-3 text-sm text-deep-teal">
              {MESSAGES.forgotNeutral}
            </p>
            <div>
              <label htmlFor="fp-otp" className="form-label">
                6-digit OTP (demo code: {DEMO_OTP})
              </label>
              <input
                id="fp-otp"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                className="form-field tracking-widest"
                placeholder="••••••"
              />
            </div>
            <div>
              <label htmlFor="fp-password" className="form-label">
                New password (at least 8 characters)
              </label>
              <input
                id="fp-password"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="form-field"
                placeholder="Create a new password"
              />
            </div>
            {error && <p className="form-error">{error}</p>}
            <button type="submit" className="btn-primary w-full min-h-[48px]">
              Set new password
            </button>
          </form>
        )}

        {step === 'done' && (
          <div className="animate-fade-in mt-5 rounded-xl border border-success/30 bg-success-bg p-6">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-6 w-6 text-success shrink-0" aria-hidden="true" />
              <div>
                <p className="font-ui text-[16px] font-medium text-deep-teal">
                  Password updated
                </p>
                <p className="mt-1 text-sm text-muted">
                  Please log in with your new password to access your application.
                </p>
                <Link to="/login" className="btn-primary mt-4">
                  Log in now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
