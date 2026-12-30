import { AlertCircle, ArrowRight, Eye, EyeOff, Lock, ShieldCheck } from '../../components/Icons'
import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { usePortal } from '../../context/PortalContext'
import { SITE } from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

export function LoginPage() {
  usePageMeta(
    'Applicant Log In',
    'Log in to your SMH Group of Institutions applicant account to start or continue your application.'
  )
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { isAuthenticated, loginWithPassword, sendLoginOtp, loginWithOtp } = usePortal()

  const nextPath = params.get('next') || '/dashboard'
  const safeNext = nextPath.startsWith('/') ? nextPath : '/dashboard'
  const cameFromApply = safeNext.startsWith('/application')

  const [mode, setMode] = useState<'password' | 'otp'>('password')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isAuthenticated) {
    return <Navigate to={safeNext} replace />
  }

  const registerHref =
    params.get('next')
      ? `/register?next=${encodeURIComponent(safeNext)}`
      : '/register'

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!identifier.trim()) {
      setError('Please enter your registered email or 10-digit mobile number.')
      return
    }

    if (mode === 'password') {
      if (!password) {
        setError('Please enter your password.')
        return
      }
      setSubmitting(true)
      setError('')
      const result = await loginWithPassword(identifier.trim(), password, rememberMe)
      setSubmitting(false)
      if (!result.ok) {
        setError(result.error || 'Unable to log in.')
        return
      }
      navigate(safeNext, { replace: true })
    } else {
      if (!otpSent) {
        const res = sendLoginOtp(identifier.trim())
        if (!res.ok) {
          setError(res.error || 'Could not send OTP.')
          return
        }
        setError('')
        setOtpSent(true)
        return
      }
      const res = loginWithOtp(identifier.trim(), otp, rememberMe)
      if (!res.ok) {
        setError(res.error || 'Invalid OTP.')
        return
      }
      setError('')
      navigate(safeNext, { replace: true })
    }
  }

  return (
    <div className="animate-fade-in">
      <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-elevated">
        {/* Official crest dark-teal banner */}
        <div className="relative bg-deep-teal px-6 py-7 sm:px-8 text-white">
          <img
            src="/images/hero-campus.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
          />
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <img
                src="/images/smh-official-logo.jpg"
                alt="SMH Group of Institutions — Sugnana Education Trust"
                className="h-14 w-14 shrink-0 rounded-xl bg-white p-1 object-contain shadow-md"
              />
              <div>
                <p className="font-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-amber">
                  {SITE.trustName}
                </p>
                <h1 className="font-serif text-[24px] sm:text-[28px] font-normal text-white leading-tight">
                  Applicant Portal Sign In
                </h1>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-ui text-xs text-mint backdrop-blur-sm">
              <Lock className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              Login required to apply
            </span>
          </div>

          {/* Auth tab switch */}
          <div className="relative z-10 mt-6 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1 sm:max-w-xs">
            <span className="flex items-center justify-center rounded-lg bg-amber px-4 py-2 font-ui text-sm font-semibold text-deep-teal">
              Log in
            </span>
            <Link
              to={registerHref}
              className="flex items-center justify-center rounded-lg px-4 py-2 font-ui text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              Register
            </Link>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          {/* Login-to-apply notice when redirected from Apply CTA */}
          {cameFromApply && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-amber/45 bg-warning-bg px-4 py-3.5 text-sm text-warning"
            >
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <div>
                <p className="font-ui font-semibold text-deep-teal">
                  Please log in first to apply online
                </p>
                <p className="mt-0.5 text-ink/85">
                  Sign in with your registered account to open the application form. New applicant?{' '}
                  <Link
                    to={registerHref}
                    className="font-semibold text-teal underline underline-offset-2"
                  >
                    Create an account first
                  </Link>
                  .
                </p>
              </div>
            </div>
          )}

          {/* Mode tabs: Password vs OTP */}
          <div className="flex gap-2 border-b border-line pb-3">
            <button
              type="button"
              onClick={() => {
                setMode('password')
                setOtpSent(false)
                setError('')
              }}
              className={`rounded-lg px-3.5 py-2 font-ui text-sm font-medium transition-colors cursor-pointer ${
                mode === 'password'
                  ? 'bg-mint text-deep-teal'
                  : 'text-muted hover:bg-mint-soft hover:text-deep-teal'
              }`}
            >
              Password login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('otp')
                setOtpSent(false)
                setError('')
              }}
              className={`rounded-lg px-3.5 py-2 font-ui text-sm font-medium transition-colors cursor-pointer ${
                mode === 'otp'
                  ? 'bg-mint text-deep-teal'
                  : 'text-muted hover:bg-mint-soft hover:text-deep-teal'
              }`}
            >
              OTP login
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="login-id" className="form-label">
                Registered email or mobile number
              </label>
              <input
                id="login-id"
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="form-field"
                placeholder="you@example.com or 9876543210"
                autoComplete="username"
              />
            </div>

            {mode === 'password' ? (
              <div>
                <label htmlFor="login-password" className="form-label">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-field pr-12"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-2 text-muted hover:text-deep-teal"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            ) : (
              otpSent && (
                <div className="animate-fade-in">
                  <label htmlFor="login-otp" className="form-label">
                    Enter 6-digit OTP
                  </label>
                  <input
                    id="login-otp"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    className="form-field tracking-[0.3em]"
                    placeholder="••••••"
                  />
                </div>
              )
            )}

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-danger/35 bg-danger-bg px-4 py-3 text-sm font-medium text-danger"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <label className="flex items-center gap-2 cursor-pointer text-ink">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 accent-teal"
                />
                Keep me signed in
              </label>
              <Link
                to="/forgot-password"
                className="font-ui font-medium text-teal hover:underline underline-offset-4"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full min-h-[48px]"
            >
              {mode === 'password'
                ? submitting
                  ? 'Signing in...'
                  : 'Log in & continue'
                : otpSent
                  ? 'Verify OTP & log in'
                  : 'Send OTP'}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="rounded-xl border border-line bg-off-white px-4 py-4 text-center text-[15px] text-muted">
            New to {SITE.brandName}?{' '}
            <Link
              to={registerHref}
              className="font-ui font-semibold text-teal hover:underline underline-offset-4"
            >
              Register an account to apply
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
