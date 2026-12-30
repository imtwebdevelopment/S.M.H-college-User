import { Save, Upload } from '../../components/Icons'
import { useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Stepper } from '../../components/Stepper'
import { usePortal, type ApplicationDetails } from '../../context/PortalContext'
import { COLLEGES, COURSES, STATES_CITIES, type CollegeSlug } from '../../data/siteData'
import { usePageMeta } from '../../hooks/usePageMeta'

export function ApplicationPage() {
  usePageMeta(
    'Application Form',
    'Complete your personal, parent, address, academic details and declaration.'
  )
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { user, isAuthenticated, updateDraft, submitApplication } = usePortal()

  const reqCollege = params.get('college')
  const reqCourse = params.get('course')
  const validReqCollege =
    reqCollege && COLLEGES.some((c) => c.slug === reqCollege) ? reqCollege : null
  const validReqCourse =
    reqCourse && COURSES.some((c) => c.code === reqCourse) ? reqCourse : null

  const [form, setForm] = useState<ApplicationDetails>(() =>
    user
      ? {
          ...user.details,
          collegeSlug: validReqCollege ?? user.details.collegeSlug,
          courseCode: validReqCourse ?? user.details.courseCode,
        }
      : {
          fullName: '',
          dob: '',
          gender: '',
          email: '',
          mobile: '',
          parentName: '',
          parentMobile: '',
          addressLine: '',
          state: 'Karnataka',
          city: 'Bengaluru',
          pincode: '',
          qualification: 'PUC / 10+2',
          board: '',
          yearOfPassing: '2026',
          percentage: '',
          neetScore: '',
          collegeSlug: 'physiotherapy',
          courseCode: 'BPT',
          photoName: '',
          declarationAccepted: false,
        }
  )
  const [errors, setErrors] = useState<Record<string, string>>({})

  const coursesForCollege = useMemo(
    () => COURSES.filter((c) => c.collegeSlug === form.collegeSlug),
    [form.collegeSlug]
  )

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />
  }

  const cities = STATES_CITIES[form.state] || ['Other']

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, photoName: 'Photo must be up to 2 MB (JPG or PNG).' }))
      return
    }
    setErrors((prev) => {
      const next = { ...prev }
      delete next.photoName
      return next
    })
    setForm((prev) => ({ ...prev, photoName: file.name }))
  }

  const handleSaveDraft = () => {
    updateDraft(form)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const nextErrors: Record<string, string> = {}
    if (!form.fullName.trim()) nextErrors.fullName = 'Required.'
    if (!form.dob) nextErrors.dob = 'Enter your date of birth.'
    if (!form.gender) nextErrors.gender = 'Select an option.'
    if (!form.parentName.trim()) nextErrors.parentName = 'Enter parent or guardian name.'
    if (!/^\d{10}$/.test(form.parentMobile.replace(/\D/g, '')))
      nextErrors.parentMobile = 'Enter a valid 10-digit number.'
    if (!form.addressLine.trim()) nextErrors.addressLine = 'Enter your street address.'
    if (!/^\d{6}$/.test(form.pincode.replace(/\D/g, '')))
      nextErrors.pincode = 'Enter a 6-digit PIN code.'
    if (!form.board.trim()) nextErrors.board = 'Enter your board or university.'
    if (!form.percentage.trim()) nextErrors.percentage = 'Enter your score or percentage.'
    if (!form.declarationAccepted)
      nextErrors.declarationAccepted = 'Please confirm the declaration before submitting.'

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    submitApplication(form)
    navigate('/payment')
  }

  const isSubmitted = user.status !== 'Registered'

  return (
    <div className="animate-fade-in space-y-6">
      <div className="card-smh p-6">
        <Stepper currentStep={2} highlightCurrent />
      </div>

      <form onSubmit={handleSubmit} noValidate className="card-smh p-6 md:p-8 space-y-8">
        <div>
          <span className="mb-3 block h-1 w-10 rounded-full bg-amber" aria-hidden="true" />
          <h1 className="font-serif text-[26px] md:text-[32px]">Step 2: Application form</h1>
          <p className="mt-1 text-[15px] text-muted">
            Application ID: <strong className="text-deep-teal">{user.applicationId}</strong>. You
            can save a draft anytime and return later.
          </p>
        </div>

        {/* Personal details */}
        <fieldset className="space-y-4">
          <legend className="font-ui text-[17px] font-semibold text-deep-teal border-b border-line pb-2 w-full">
            Personal details
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="app-name" className="form-label">
                Full name (as on 10th marks card)
              </label>
              <input
                id="app-name"
                type="text"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                className={`form-field ${errors.fullName ? 'form-field-error' : ''}`}
              />
              {errors.fullName && <p className="form-error">{errors.fullName}</p>}
            </div>

            <div>
              <label htmlFor="app-dob" className="form-label">
                Date of birth
              </label>
              <input
                id="app-dob"
                type="date"
                value={form.dob}
                onChange={(e) => setForm({ ...form, dob: e.target.value })}
                className={`form-field ${errors.dob ? 'form-field-error' : ''}`}
              />
              {errors.dob && <p className="form-error">{errors.dob}</p>}
            </div>

            <div>
              <label htmlFor="app-gender" className="form-label">
                Gender
              </label>
              <select
                id="app-gender"
                value={form.gender}
                onChange={(e) => setForm({ ...form, gender: e.target.value })}
                className={`form-field ${errors.gender ? 'form-field-error' : ''}`}
              >
                <option value="">Select</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              {errors.gender && <p className="form-error">{errors.gender}</p>}
            </div>

            <div>
              <label htmlFor="app-email" className="form-label">
                Email
              </label>
              <input id="app-email" type="email" value={form.email} readOnly className="form-field bg-off-white text-muted" />
            </div>

            <div>
              <label htmlFor="app-mobile" className="form-label">
                Mobile
              </label>
              <input id="app-mobile" type="tel" value={`+91 ${form.mobile}`} readOnly className="form-field bg-off-white text-muted" />
            </div>
          </div>
        </fieldset>

        {/* Parent & address */}
        <fieldset className="space-y-4">
          <legend className="font-ui text-[17px] font-semibold text-deep-teal border-b border-line pb-2 w-full">
            Parent / guardian &amp; address
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="app-parent" className="form-label">
                Parent / guardian name
              </label>
              <input
                id="app-parent"
                type="text"
                value={form.parentName}
                onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                className={`form-field ${errors.parentName ? 'form-field-error' : ''}`}
              />
              {errors.parentName && <p className="form-error">{errors.parentName}</p>}
            </div>

            <div>
              <label htmlFor="app-parent-mobile" className="form-label">
                Parent / guardian mobile
              </label>
              <input
                id="app-parent-mobile"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                value={form.parentMobile}
                onChange={(e) =>
                  setForm({ ...form, parentMobile: e.target.value.replace(/\D/g, '') })
                }
                className={`form-field ${errors.parentMobile ? 'form-field-error' : ''}`}
                placeholder="10-digit mobile number"
              />
              {errors.parentMobile && <p className="form-error">{errors.parentMobile}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="app-address" className="form-label">
                Correspondence address
              </label>
              <input
                id="app-address"
                type="text"
                value={form.addressLine}
                onChange={(e) => setForm({ ...form, addressLine: e.target.value })}
                className={`form-field ${errors.addressLine ? 'form-field-error' : ''}`}
                placeholder="House number, street, locality"
              />
              {errors.addressLine && <p className="form-error">{errors.addressLine}</p>}
            </div>

            <div>
              <label htmlFor="app-state" className="form-label">
                State
              </label>
              <select
                id="app-state"
                value={form.state}
                onChange={(e) =>
                  setForm({
                    ...form,
                    state: e.target.value,
                    city: (STATES_CITIES[e.target.value] || ['Other'])[0],
                  })
                }
                className="form-field"
              >
                {Object.keys(STATES_CITIES).map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="app-city" className="form-label">
                  City
                </label>
                <select
                  id="app-city"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="form-field"
                >
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="app-pin" className="form-label">
                  PIN code
                </label>
                <input
                  id="app-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={form.pincode}
                  onChange={(e) =>
                    setForm({ ...form, pincode: e.target.value.replace(/\D/g, '') })
                  }
                  className={`form-field ${errors.pincode ? 'form-field-error' : ''}`}
                  placeholder="560049"
                />
                {errors.pincode && <p className="form-error">{errors.pincode}</p>}
              </div>
            </div>
          </div>
        </fieldset>

        {/* Academic details & course */}
        <fieldset className="space-y-4">
          <legend className="font-ui text-[17px] font-semibold text-deep-teal border-b border-line pb-2 w-full">
            Academic details &amp; course choice
          </legend>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="app-college" className="form-label">
                College
              </label>
              <select
                id="app-college"
                value={form.collegeSlug}
                onChange={(e) => {
                  const slug = e.target.value as CollegeSlug
                  const first = COURSES.find((c) => c.collegeSlug === slug)
                  setForm({
                    ...form,
                    collegeSlug: slug,
                    courseCode: first ? first.code : form.courseCode,
                  })
                }}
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
              <label htmlFor="app-course" className="form-label">
                Course
              </label>
              <select
                id="app-course"
                value={form.courseCode}
                onChange={(e) => setForm({ ...form, courseCode: e.target.value })}
                className="form-field"
              >
                {coursesForCollege.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="app-qual" className="form-label">
                Qualifying exam
              </label>
              <input
                id="app-qual"
                type="text"
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                className="form-field"
              />
            </div>

            <div>
              <label htmlFor="app-board" className="form-label">
                Board / university
              </label>
              <input
                id="app-board"
                type="text"
                value={form.board}
                onChange={(e) => setForm({ ...form, board: e.target.value })}
                className={`form-field ${errors.board ? 'form-field-error' : ''}`}
                placeholder="e.g. Karnataka PU Board / CBSE"
              />
              {errors.board && <p className="form-error">{errors.board}</p>}
            </div>

            <div>
              <label htmlFor="app-year" className="form-label">
                Year of passing
              </label>
              <input
                id="app-year"
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={form.yearOfPassing}
                onChange={(e) =>
                  setForm({ ...form, yearOfPassing: e.target.value.replace(/\D/g, '') })
                }
                className="form-field"
              />
            </div>

            <div>
              <label htmlFor="app-pct" className="form-label">
                Aggregate % / CGPA
              </label>
              <input
                id="app-pct"
                type="text"
                value={form.percentage}
                onChange={(e) => setForm({ ...form, percentage: e.target.value })}
                className={`form-field ${errors.percentage ? 'form-field-error' : ''}`}
                placeholder="e.g. 84%"
              />
              {errors.percentage && <p className="form-error">{errors.percentage}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="app-neet" className="form-label">
                NEET UG roll number / score (if applicable for BPT / BOT)
              </label>
              <input
                id="app-neet"
                type="text"
                value={form.neetScore}
                onChange={(e) => setForm({ ...form, neetScore: e.target.value })}
                className="form-field"
                placeholder="Leave blank if awaiting official notice"
              />
            </div>
          </div>
        </fieldset>

        {/* Photo upload */}
        <div className="space-y-2">
          <label htmlFor="app-photo" className="form-label">
            Passport-size photograph (JPG or PNG, up to [2] MB)
          </label>
          <label
            htmlFor="app-photo"
            className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-dashed border-teal/40 bg-mint-soft px-4 py-4 hover:bg-mint transition-colors"
          >
            <div className="flex items-center gap-3">
              <Upload className="h-5 w-5 text-teal shrink-0" aria-hidden="true" />
              <div>
                <p className="font-ui text-sm font-medium text-deep-teal">
                  {form.photoName || 'Choose photo file'}
                </p>
                <p className="text-xs text-muted">Recent colour photo on a plain background</p>
              </div>
            </div>
            <span className="font-ui text-xs font-medium text-teal underline">Browse</span>
          </label>
          <input
            id="app-photo"
            type="file"
            accept="image/jpeg,image/png"
            onChange={handlePhotoChange}
            className="sr-only"
          />
          {errors.photoName && <p className="form-error">{errors.photoName}</p>}
        </div>

        {/* Review & declaration */}
        <div className="rounded-xl border border-line bg-off-white p-5">
          <h2 className="font-ui text-[16px] font-semibold text-deep-teal">
            Review &amp; declaration
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Applying for <strong>{form.courseCode}</strong> at{' '}
            <strong>{COLLEGES.find((c) => c.slug === form.collegeSlug)?.name}</strong>.
          </p>
          <label className="mt-4 flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={form.declarationAccepted}
              onChange={(e) => setForm({ ...form, declarationAccepted: e.target.checked })}
              className="mt-1 h-4 w-4 accent-teal"
            />
            <span className="text-[15px] text-ink">
              I confirm that the details entered are accurate and match my official records. I
              understand that admissions are subject to verification and regulatory approval.
            </span>
          </label>
          {errors.declarationAccepted && (
            <p className="form-error pl-7">{errors.declarationAccepted}</p>
          )}
        </div>

        {/* Action buttons matching p. 13: Save draft, Submit */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={handleSaveDraft}
            className="btn-secondary min-h-[48px]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Save draft
          </button>
          <button type="submit" className="btn-primary min-h-[48px] px-8">
            {isSubmitted ? 'Update & continue' : 'Submit application'}
          </button>
        </div>
      </form>
    </div>
  )
}
