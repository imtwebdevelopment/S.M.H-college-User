import { CheckCircle2, Eye, EyeOff, RefreshCw } from '../../components/Icons'
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { PasswordStrengthMeter } from '../../components/PasswordStrengthMeter'
import { usePortal } from '../../context/PortalContext'
import {
  COLLEGES,
  COURSES,
  MESSAGES,
  STATES_CITIES,
  type CollegeSlug,
} from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < 5; i++) {
    out += chars[Math.floor(Math.random() * chars.length)]
  }
  return out
}

const DEMO_OTP = '123456'

export function RegisterPage() {
  usePageMeta(
    'Register — Applicant Portal',
    'Start your SMH Colleges online application by registering with your mobile OTP and email.'
  )
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { registerUser, notify } = usePortal()

  const initialCollege = (params.get('college') as CollegeSlug) || 'physiotherapy'
  const nextPath = params.get('next') || '/application'
  const safeNext = nextPath.startsWith('/') ? nextPath : '/application'
  const validCollege = COLLEGES.some((c) => c.slug === initialCollege)
    ? initialCollege
    : 'physiotherapy'

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [emailValidated, setEmailValidated] = useState(false)
  const [mobile, setMobile] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState('')
  const [otpVerified, setOtpVerified] = useState(false)
  const [otpAttempts, setOtpAttempts] = useState(0)
  const [resendSeconds, setResendSeconds] = useState(0)

  const [stateName, setStateName] = useState('Karnataka')
  const [city, setCity] = useState('Bengaluru')
  const [collegeSlug, setCollegeSlug] = useState<CollegeSlug>(validCollege)
  const collegeCourses = useMemo(
    () => COURSES.filter((c) => c.collegeSlug === collegeSlug),
    [collegeSlug]
  )
  const [courseCode, setCourseCode] = useState(() => {
    const requested = params.get('course')
    if (requested && COURSES.some((c) => c.code === requested && c.collegeSlug === validCollege)) {
      return requested
    }
    return COURSES.find((c) => c.collegeSlug === validCollege)?.code || 'BPT'
  })

  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [captchaCode, setCaptchaCode] = useState(generateCaptcha)
  const [captchaInput, setCaptchaInput] = useState('')

  // Consents (p. 11: required & optional both unticked by default)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [marketingUpdates, setMarketingUpdates] = useState(false)
  const [isUnder18, setIsUnder18] = useState(false)
  const [guardianName, setGuardianName] = useState('')
  const [guardianConsent, setGuardianConsent] = useState(false)

  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (resendSeconds <= 0) return
    const timer = window.setTimeout(() => setResendSeconds((s) => s - 1), 1000)
    return () => window.clearTimeout(timer)
  }, [resendSeconds])

  const cities = STATES_CITIES[stateName] || ['Other']

  const handleStateChange = (nextState: string) => {
    setStateName(nextState)
    setCity((STATES_CITIES[nextState] || ['Other'])[0])
  }

  const handleCollegeChange = (nextCollege: CollegeSlug) => {
    setCollegeSlug(nextCollege)
    const first = COURSES.find((c) => c.collegeSlug === nextCollege)
    if (first) setCourseCode(first.code)
  }

  const handleValidateEmail = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrors((prev) => ({ ...prev, email: 'Please enter a valid email address.' }))
      setEmailValidated(false)
      return
    }
    setErrors((prev) => {
      const next = { ...prev }
      delete next.email
      return next
    })
    setEmailValidated(true)
    notify('Email address verified', 'success')
  }

  const handleSendOtp = () => {
    if (!/^\d{10}$/.test(mobile.replace(/\D/g, ''))) {
      setErrors((prev) => ({ ...prev, mobile: 'Enter a valid 10-digit mobile number.' }))
      return
    }
    setErrors((prev) => {
      const next = { ...prev }
      delete next.mobile
      delete next.otp
      return next
    })
    setOtpSent(true)
    setOtpVerified(false)
    setOtp('')
    setOtpAttempts(0)
    setResendSeconds(30)
    notify(`${MESSAGES.otpSent} (demo code: ${DEMO_OTP})`, 'success')
  }

  const handleVerifyOtp = () => {
    if (otpAttempts >= 3) {
      setErrors((prev) => ({
        ...prev,
        otp: 'Too many attempts. Please resend a new code.',
      }))
      return
    }
    if (otp.trim() === DEMO_OTP) {
      setOtpVerified(true)
      setErrors((prev) => {
        const next = { ...prev }
        delete next.otp
        return next
      })
      notify('Mobile number verified', 'success')
    } else {
      setOtpAttempts((a) => a + 1)
      setErrors((prev) => ({ ...prev, otp: MESSAGES.wrongOtp }))
    }
  }

  // Progress bar across 3 short parts (p. 11)
  const step1Done = fullName.trim().length > 1 && emailValidated && otpVerified
  const step2Done = Boolean(stateName && city && collegeSlug && courseCode)
  const currentPart = !step1Done ? 1 : !step2Done ? 2 : 3

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}

    if (!fullName.trim()) nextErrors.fullName = 'Enter your full name as on your 10th marks card.'
    if (!emailValidated) nextErrors.email = 'Please validate your email address before continuing.'
    if (!otpVerified) nextErrors.otp = 'Please verify your mobile number with the 6-digit OTP.'
    if (password.length < 8) nextErrors.password = 'Password must be at least 8 characters.'
    if (captchaInput.trim().toUpperCase() !== captchaCode)
      nextErrors.captcha = 'Code does not match. Please enter the characters shown.'
    if (!termsAccepted) nextErrors.terms = 'You must accept the Terms and Privacy policy to continue.'
    if (isUnder18) {
      if (!guardianName.trim())
        nextErrors.guardianName = 'Enter parent or guardian name for applicants under 18.'
      if (!guardianConsent)
        nextErrors.guardianConsent = 'Parent or guardian consent is required before processing.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const result = await registerUser({
      fullName: fullName.trim(),
      email: email.trim(),
      mobile: mobile.replace(/\D/g, ''),
      password,
      state: stateName,
      city,
      collegeSlug,
      courseCode,
      marketingUpdates,
      isUnder18,
      guardianName: isUnder18 ? guardianName.trim() : undefined,
      guardianConsent: isUnder18 ? guardianConsent : undefined,
    })
    if (!result.ok) {
      setErrors({ email: result.error || 'Unable to register account.' })
      notify(result.error || 'Unable to register account.', 'error')
      return
    }
    navigate(safeNext, { replace: true })
  }

  return (
    <div className="animate-fade-in">
      {/* Header card with official crest & matching tab switch */}
      <div className="relative overflow-hidden rounded-t-3xl bg-deep-teal px-6 py-7 text-white sm:px-8">
        <img
          src="/images/hero-campus.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18"
        />
        <div className="relative z-10 flex items-center gap-3.5">
          <img
            src="/images/smh-official-logo.jpg"
            alt="SMH Group of Institutions — Sugnana Education Trust"
            className="h-12 w-12 shrink-0 rounded-xl bg-white p-1 object-contain shadow-md"
          />
          <div>
            <h1 className="font-serif text-[24px] font-normal text-white sm:text-[30px] leading-tight">
              Create applicant account
            </h1>
            <p className="mt-0.5 text-mint/85 text-sm">
              Part {currentPart} of 3: {currentPart === 1 ? 'your details' : currentPart === 2 ? 'location & course' : 'password & consent'}
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative z-10 mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-amber transition-all duration-300"
            style={{ width: `${(currentPart / 3) * 100}%` }}
          />
        </div>

        <div className="relative z-10 mt-5 grid grid-cols-2 gap-2 rounded-xl bg-white/10 p-1 sm:max-w-xs">
          <Link
            to={params.get('next') ? `/login?next=${encodeURIComponent(safeNext)}` : '/login'}
            className="flex items-center justify-center rounded-lg px-4 py-2 font-ui text-sm font-medium text-white hover:bg-white/10 transition-colors"
          >
            Log in
          </Link>
          <span className="flex items-center justify-center rounded-lg bg-amber px-4 py-2 font-ui text-sm font-semibold text-deep-teal">
            Register
          </span>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="card-smh rounded-t-none rounded-b-3xl border-t-0 p-6 md:p-8 space-y-6 shadow-elevated"
      >
        {/* Full name */}
        <div>
          <label htmlFor="reg-name" className="form-label">
            Full name (as on 10th marks card)
          </label>
          <input
            id="reg-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className={`form-field ${errors.fullName ? 'form-field-error' : ''}`}
            placeholder="Enter your full name"
            autoComplete="name"
          />
          {errors.fullName && <p className="form-error">{errors.fullName}</p>}
        </div>

        {/* Email + Validate */}
        <div>
          <label htmlFor="reg-email" className="form-label">
            Email address
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                setEmailValidated(false)
              }}
              className={`form-field flex-1 ${errors.email ? 'form-field-error' : ''}`}
              placeholder="you@example.com"
              autoComplete="email"
            />
            <button
              type="button"
              onClick={handleValidateEmail}
              className="btn-secondary shrink-0 min-h-[48px]"
            >
              {emailValidated ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-success" aria-hidden="true" />
                  Validated
                </>
              ) : (
                'Validate'
              )}
            </button>
          </div>
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        {/* Mobile +91 + Send OTP */}
        <div className="space-y-3">
          <div>
            <label htmlFor="reg-mobile" className="form-label">
              Mobile number
            </label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="flex flex-1 gap-2">
                <span className="flex min-h-[48px] items-center rounded-lg border border-line bg-off-white px-3.5 font-ui text-sm font-medium text-deep-teal">
                  +91
                </span>
                <input
                  id="reg-mobile"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => {
                    setMobile(e.target.value.replace(/\D/g, ''))
                    setOtpVerified(false)
                  }}
                  className={`form-field flex-1 ${errors.mobile ? 'form-field-error' : ''}`}
                  placeholder="10-digit mobile number"
                  autoComplete="tel-national"
                />
              </div>
              <button
                type="button"
                onClick={handleSendOtp}
                disabled={resendSeconds > 0}
                className="btn-secondary shrink-0 min-h-[48px]"
              >
                {resendSeconds > 0
                  ? `Resend in ${resendSeconds}s`
                  : otpSent
                    ? 'Resend OTP'
                    : 'Send OTP'}
              </button>
            </div>
            {errors.mobile && <p className="form-error">{errors.mobile}</p>}
          </div>

          {otpSent && !otpVerified && (
            <div className="animate-fade-in rounded-xl border border-line bg-off-white p-4">
              <label htmlFor="reg-otp" className="form-label">
                Enter 6-digit OTP (demo code: {DEMO_OTP})
              </label>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  id="reg-otp"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                  className={`form-field flex-1 tracking-widest ${errors.otp ? 'form-field-error' : ''}`}
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  disabled={otpAttempts >= 3}
                  className="btn-secondary shrink-0 min-h-[48px]"
                >
                  Verify OTP
                </button>
              </div>
              {errors.otp && <p className="form-error">{errors.otp}</p>}
              <p className="mt-2 text-xs text-muted">
                Attempts used: {otpAttempts} of 3. Resend unlocks 30 seconds after sending.
              </p>
            </div>
          )}

          {otpVerified && (
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-success">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Mobile number verified
            </p>
          )}
          {!otpSent && errors.otp && <p className="form-error">{errors.otp}</p>}
        </div>

        {/* Cascading State, City, College, Course (p. 11) */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="reg-state" className="form-label">
              State
            </label>
            <select
              id="reg-state"
              value={stateName}
              onChange={(e) => handleStateChange(e.target.value)}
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
            <label htmlFor="reg-city" className="form-label">
              City
            </label>
            <select
              id="reg-city"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="form-field"
            >
              {cities.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="reg-college" className="form-label">
              College
            </label>
            <select
              id="reg-college"
              value={collegeSlug}
              onChange={(e) => handleCollegeChange(e.target.value as CollegeSlug)}
              className="form-field"
            >
              {COLLEGES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="reg-course" className="form-label">
              Course
            </label>
            <select
              id="reg-course"
              value={courseCode}
              onChange={(e) => setCourseCode(e.target.value)}
              className="form-field"
            >
              {collegeCourses.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Password with show/hide */}
        <div>
          <label htmlFor="reg-password" className="form-label">
            Password (at least 8 characters)
          </label>
          <div className="relative">
            <input
              id="reg-password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`form-field pr-12 ${errors.password ? 'form-field-error' : ''}`}
              placeholder="Create a strong password"
              autoComplete="new-password"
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
          {errors.password && <p className="form-error">{errors.password}</p>}
          <PasswordStrengthMeter password={password} />
        </div>

        {/* Captcha */}
        <div>
          <label htmlFor="reg-captcha" className="form-label">
            Captcha
          </label>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="flex items-center justify-between gap-3 rounded-lg border border-line bg-mint px-4 min-h-[48px] sm:w-48">
              <span
                className="select-none font-ui text-lg font-bold tracking-[0.28em] text-deep-teal"
                aria-label={`Captcha code ${captchaCode.split('').join(' ')}`}
              >
                {captchaCode}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCaptchaCode(generateCaptcha())
                  setCaptchaInput('')
                }}
                className="rounded p-1 text-teal hover:bg-white/70"
                aria-label="Refresh captcha code"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <input
              id="reg-captcha"
              type="text"
              value={captchaInput}
              onChange={(e) => setCaptchaInput(e.target.value)}
              className={`form-field flex-1 ${errors.captcha ? 'form-field-error' : ''}`}
              placeholder="Enter the code"
              autoComplete="off"
            />
          </div>
          {errors.captcha && <p className="form-error">{errors.captcha}</p>}
        </div>

        {/* Consents (p. 11) */}
        <div className="space-y-3.5 rounded-xl border border-line bg-off-white p-4 md:p-5">
          <div>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 accent-teal"
              />
              <span className="text-[15px] text-ink">
                I agree to the{' '}
                <Link to="/terms" className="font-medium text-teal underline underline-offset-2">
                  Terms and Conditions
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="font-medium text-teal underline underline-offset-2">
                  Privacy Policy
                </Link>
                . <span className="text-danger">*</span>
              </span>
            </label>
            {errors.terms && <p className="form-error pl-7">{errors.terms}</p>}
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={marketingUpdates}
              onChange={(e) => setMarketingUpdates(e.target.checked)}
              className="mt-1 h-4 w-4 accent-teal"
            />
            <span className="text-[15px] text-ink">
              Send me optional admission updates via SMS, email, WhatsApp and RCS. You can withdraw
              this anytime from your dashboard.
            </span>
          </label>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isUnder18}
              onChange={(e) => setIsUnder18(e.target.checked)}
              className="mt-1 h-4 w-4 accent-teal"
            />
            <span className="text-[15px] text-ink">
              Applicant is under 18 years old (parent or guardian consent required).
            </span>
          </label>

          {isUnder18 && (
            <div className="animate-fade-in ml-7 space-y-3 rounded-lg border border-amber/40 bg-white p-4">
              <div>
                <label htmlFor="guardian-name" className="form-label">
                  Parent or guardian full name
                </label>
                <input
                  id="guardian-name"
                  type="text"
                  value={guardianName}
                  onChange={(e) => setGuardianName(e.target.value)}
                  className={`form-field ${errors.guardianName ? 'form-field-error' : ''}`}
                  placeholder="Enter parent or guardian name"
                />
                {errors.guardianName && <p className="form-error">{errors.guardianName}</p>}
              </div>
              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={guardianConsent}
                    onChange={(e) => setGuardianConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-teal"
                  />
                  <span className="text-[14px] text-ink">
                    I am the parent/guardian and give consent to process this application.
                  </span>
                </label>
                {errors.guardianConsent && (
                  <p className="form-error pl-7">{errors.guardianConsent}</p>
                )}
              </div>
            </div>
          )}
        </div>

        <button type="submit" className="btn-primary w-full min-h-[48px]">
          Create account
        </button>
      </form>
    </div>
  )
}
