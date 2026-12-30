import React, { createContext, useContext, useEffect, useState } from 'react'
import { DOCUMENTS_LIST, MESSAGES } from '../data/siteData'

export type ApplicationStatus =
  | 'Registered'
  | 'Submitted'
  | 'Fee paid'
  | 'Verified, token paid'
  | 'Admitted'

export type DocumentState = 'Missing' | 'Pending' | 'Approved' | 'Returned'

export interface UploadedDoc {
  id: string
  label: string
  required: boolean
  status: DocumentState
  fileName?: string
  fileSize?: string
  uploadedAt?: string
  returnReason?: string
}

export interface PaymentRecord {
  id: string
  kind: 'Application fee' | 'Token fee'
  amount: string
  status: 'Paid' | 'Pending' | 'Failed'
  date: string
  reference: string
}

export interface ApplicationDetails {
  fullName: string
  dob: string
  gender: string
  email: string
  mobile: string
  parentName: string
  parentMobile: string
  addressLine: string
  state: string
  city: string
  pincode: string
  qualification: string
  board: string
  yearOfPassing: string
  percentage: string
  neetScore: string
  collegeSlug: string
  courseCode: string
  photoName: string
  declarationAccepted: boolean
}

export interface PortalUser {
  applicationId: string
  fullName: string
  email: string
  mobile: string
  state: string
  city: string
  collegeSlug: string
  courseCode: string
  isUnder18: boolean
  guardianName?: string
  guardianConsent?: boolean
  marketingUpdates: boolean
  rememberMe: boolean
  status: ApplicationStatus
  docsVerified: boolean
  tokenPaid: boolean
  applicationFeePaid: boolean
  details: ApplicationDetails
  documents: UploadedDoc[]
  payments: PaymentRecord[]
  reportingDate: string
  createdAt: string
}

interface StoredAccount {
  user: PortalUser
  passwordHash: string
  salt: string
}

export interface ToastMessage {
  id: number
  text: string
  tone: 'info' | 'success' | 'error'
}

export interface AuthResult {
  ok: boolean
  error?: string
}

interface PortalContextValue {
  user: PortalUser | null
  isAuthenticated: boolean
  registeredCount: number
  toasts: ToastMessage[]
  isOffline: boolean
  notify: (text: string, tone?: ToastMessage['tone']) => void
  dismissToast: (id: number) => void
  registerUser: (input: {
    fullName: string
    email: string
    mobile: string
    password: string
    state: string
    city: string
    collegeSlug: string
    courseCode: string
    marketingUpdates: boolean
    isUnder18: boolean
    guardianName?: string
    guardianConsent?: boolean
  }) => Promise<AuthResult>
  loginWithPassword: (
    identifier: string,
    password: string,
    rememberMe: boolean
  ) => Promise<AuthResult>
  sendLoginOtp: (identifier: string) => AuthResult
  loginWithOtp: (identifier: string, otpCode: string, rememberMe: boolean) => AuthResult
  resetPassword: (identifier: string, newPassword: string) => Promise<AuthResult>
  logoutUser: () => void
  updateDraft: (details: Partial<ApplicationDetails>) => void
  submitApplication: (details: ApplicationDetails) => void
  recordPayment: (
    kind: 'Application fee' | 'Token fee',
    outcome: 'Paid' | 'Failed'
  ) => PaymentRecord | null
  uploadDocument: (docId: string, fileName: string, fileSize: string) => void
  setMarketingUpdates: (value: boolean) => void
  previewStage: (
    stage:
      | 'Registered'
      | 'Submitted'
      | 'Fee paid'
      | 'Returned doc'
      | 'Verified ready'
      | 'Verified, token paid'
      | 'Admitted'
  ) => void
  resetDemo: () => void
}

const ACCOUNTS_KEY = 'smh_accounts_v1'
const SESSION_KEY = 'smh_active_session_v1'

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function makeSalt(): string {
  const bytes = new Uint8Array(12)
  crypto.getRandomValues(bytes)
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function normalizeEmail(val: string) {
  return val.trim().toLowerCase()
}

function normalizeMobile(val: string) {
  const digits = val.replace(/\D/g, '')
  return digits.length > 10 ? digits.slice(-10) : digits
}

function loadAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY)
    return raw ? (JSON.parse(raw) as StoredAccount[]) : []
  } catch {
    return []
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  try {
    localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
  } catch {
    // Ignore storage quota errors
  }
}

function findAccountIndex(accounts: StoredAccount[], identifier: string): number {
  const trimmed = identifier.trim()
  const email = normalizeEmail(trimmed)
  const mobile = normalizeMobile(trimmed)
  return accounts.findIndex(
    (a) =>
      normalizeEmail(a.user.email) === email ||
      (mobile.length === 10 && normalizeMobile(a.user.mobile) === mobile)
  )
}

function readActiveAppId(): string | null {
  try {
    return (
      localStorage.getItem(SESSION_KEY) ||
      sessionStorage.getItem(SESSION_KEY) ||
      null
    )
  } catch {
    return null
  }
}

function writeActiveAppId(appId: string | null, rememberMe = true) {
  try {
    localStorage.removeItem(SESSION_KEY)
    sessionStorage.removeItem(SESSION_KEY)
    if (appId) {
      if (rememberMe) {
        localStorage.setItem(SESSION_KEY, appId)
      } else {
        sessionStorage.setItem(SESSION_KEY, appId)
      }
    }
  } catch {
    // Ignore storage errors
  }
}

const initialDocs = (): UploadedDoc[] =>
  DOCUMENTS_LIST.map((d) => ({
    id: d.id,
    label: d.label,
    required: d.required,
    status: 'Missing',
  }))

const PortalContext = createContext<PortalContextValue | undefined>(undefined)

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [accounts, setAccounts] = useState<StoredAccount[]>(() => loadAccounts())
  const [activeAppId, setActiveAppId] = useState<string | null>(() => readActiveAppId())
  const [pendingOtp, setPendingOtp] = useState<{ appId: string; code: string } | null>(null)
  const [toasts, setToasts] = useState<ToastMessage[]>([])
  const [isOffline, setIsOffline] = useState<boolean>(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  )

  const user =
    activeAppId
      ? accounts.find((a) => a.user.applicationId === activeAppId)?.user ?? null
      : null
  const isAuthenticated = Boolean(user)

  useEffect(() => {
    saveAccounts(accounts)
  }, [accounts])

  useEffect(() => {
    const goOffline = () => setIsOffline(true)
    const goOnline = () => setIsOffline(false)
    window.addEventListener('offline', goOffline)
    window.addEventListener('online', goOnline)
    return () => {
      window.removeEventListener('offline', goOffline)
      window.removeEventListener('online', goOnline)
    }
  }, [])

  const notify = (text: string, tone: ToastMessage['tone'] = 'info') => {
    const id = Date.now() + Math.floor(Math.random() * 1000)
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 6000)
  }

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  const mutateActiveUser = (updater: (prev: PortalUser) => PortalUser) => {
    if (!activeAppId) return
    setAccounts((prevAccounts) =>
      prevAccounts.map((acc) =>
        acc.user.applicationId === activeAppId
          ? { ...acc, user: updater(acc.user) }
          : acc
      )
    )
  }

  const registerUser: PortalContextValue['registerUser'] = async (input) => {
    const normEmail = normalizeEmail(input.email)
    const normMobile = normalizeMobile(input.mobile)

    const duplicate = accounts.find(
      (a) =>
        normalizeEmail(a.user.email) === normEmail ||
        normalizeMobile(a.user.mobile) === normMobile
    )
    if (duplicate) {
      return {
        ok: false,
        error:
          'An account with this email or mobile number already exists. Please log in instead.',
      }
    }

    const salt = makeSalt()
    const passwordHash = await hashPassword(input.password, salt)
    const appId = `SMH-2027-${Math.floor(1000 + Math.random() * 9000)}`
    const newUser: PortalUser = {
      applicationId: appId,
      fullName: input.fullName,
      email: normEmail,
      mobile: normMobile,
      state: input.state,
      city: input.city,
      collegeSlug: input.collegeSlug,
      courseCode: input.courseCode,
      isUnder18: input.isUnder18,
      guardianName: input.guardianName,
      guardianConsent: input.guardianConsent,
      marketingUpdates: input.marketingUpdates,
      rememberMe: true,
      status: 'Registered',
      docsVerified: false,
      tokenPaid: false,
      applicationFeePaid: false,
      details: {
        fullName: input.fullName,
        dob: '',
        gender: '',
        email: normEmail,
        mobile: normMobile,
        parentName: input.guardianName || '',
        parentMobile: '',
        addressLine: '',
        state: input.state,
        city: input.city,
        pincode: '',
        qualification: 'PUC / 10+2',
        board: '',
        yearOfPassing: '2026',
        percentage: '',
        neetScore: '',
        collegeSlug: input.collegeSlug,
        courseCode: input.courseCode,
        photoName: '',
        declarationAccepted: false,
      },
      documents: initialDocs(),
      payments: [],
      reportingDate: '[confirm reporting date]',
      createdAt: new Date().toLocaleDateString('en-IN'),
    }

    setAccounts((prev) => [...prev, { user: newUser, passwordHash, salt }])
    setActiveAppId(appId)
    writeActiveAppId(appId, true)
    notify(`Account created. Application ID: ${appId}`, 'success')
    return { ok: true }
  }

  const loginWithPassword: PortalContextValue['loginWithPassword'] = async (
    identifier,
    password,
    rememberMe
  ) => {
    const idx = findAccountIndex(accounts, identifier)
    if (idx === -1) {
      return {
        ok: false,
        error: 'No account found with that email or mobile number. Please register first.',
      }
    }
    const account = accounts[idx]
    const attemptHash = await hashPassword(password, account.salt)
    if (attemptHash !== account.passwordHash) {
      return {
        ok: false,
        error: 'Incorrect password. Please try again or use Forgot password.',
      }
    }

    setAccounts((prev) =>
      prev.map((a, i) =>
        i === idx ? { ...a, user: { ...a.user, rememberMe } } : a
      )
    )
    setActiveAppId(account.user.applicationId)
    writeActiveAppId(account.user.applicationId, rememberMe)
    notify(`Welcome back, ${account.user.fullName}`, 'success')
    return { ok: true }
  }

  const sendLoginOtp: PortalContextValue['sendLoginOtp'] = (identifier) => {
    const idx = findAccountIndex(accounts, identifier)
    if (idx === -1) {
      return {
        ok: false,
        error: 'No registered account found with that email or mobile number. Please register first.',
      }
    }
    const code = String(Math.floor(100000 + Math.random() * 900000))
    setPendingOtp({ appId: accounts[idx].user.applicationId, code })
    notify(`${MESSAGES.otpSent} (OTP preview: ${code})`, 'success')
    return { ok: true }
  }

  const loginWithOtp: PortalContextValue['loginWithOtp'] = (
    identifier,
    otpCode,
    rememberMe
  ) => {
    const idx = findAccountIndex(accounts, identifier)
    if (idx === -1) {
      return { ok: false, error: 'Account not found. Please register first.' }
    }
    const account = accounts[idx]
    if (
      !pendingOtp ||
      pendingOtp.appId !== account.user.applicationId ||
      otpCode.trim() !== pendingOtp.code
    ) {
      return { ok: false, error: MESSAGES.wrongOtp }
    }
    setPendingOtp(null)
    setAccounts((prev) =>
      prev.map((a, i) =>
        i === idx ? { ...a, user: { ...a.user, rememberMe } } : a
      )
    )
    setActiveAppId(account.user.applicationId)
    writeActiveAppId(account.user.applicationId, rememberMe)
    notify(`Welcome back, ${account.user.fullName}`, 'success')
    return { ok: true }
  }

  const resetPassword: PortalContextValue['resetPassword'] = async (
    identifier,
    newPassword
  ) => {
    const idx = findAccountIndex(accounts, identifier)
    if (idx === -1) {
      // Non-enumerating friendly response
      return { ok: true }
    }
    const salt = makeSalt()
    const passwordHash = await hashPassword(newPassword, salt)
    setAccounts((prev) =>
      prev.map((a, i) => (i === idx ? { ...a, salt, passwordHash } : a))
    )
    return { ok: true }
  }

  const logoutUser = () => {
    setActiveAppId(null)
    setPendingOtp(null)
    writeActiveAppId(null)
    notify('You have been logged out', 'info')
  }

  const updateDraft = (details: Partial<ApplicationDetails>) => {
    mutateActiveUser((prev) => ({
      ...prev,
      fullName: details.fullName ?? prev.fullName,
      collegeSlug: details.collegeSlug ?? prev.collegeSlug,
      courseCode: details.courseCode ?? prev.courseCode,
      details: { ...prev.details, ...details },
    }))
    notify(MESSAGES.draftSaved, 'success')
  }

  const submitApplication = (details: ApplicationDetails) => {
    if (!user) return
    mutateActiveUser((prev) => ({
      ...prev,
      fullName: details.fullName,
      collegeSlug: details.collegeSlug,
      courseCode: details.courseCode,
      details,
      status: prev.status === 'Registered' ? 'Submitted' : prev.status,
    }))
    notify(MESSAGES.submitted(user.applicationId), 'success')
  }

  const recordPayment: PortalContextValue['recordPayment'] = (kind, outcome) => {
    if (!user) return null
    const record: PaymentRecord = {
      id: `PAY-${Math.floor(100000 + Math.random() * 900000)}`,
      kind,
      amount: kind === 'Application fee' ? '[amount]' : '[token amount]',
      status: outcome,
      date: new Date().toLocaleDateString('en-IN'),
      reference: `GW-SIM-${Math.floor(1000000 + Math.random() * 9000000)}`,
    }
    mutateActiveUser((prev) => {
      const applicationFeePaid =
        prev.applicationFeePaid || (kind === 'Application fee' && outcome === 'Paid')
      const tokenPaid = prev.tokenPaid || (kind === 'Token fee' && outcome === 'Paid')
      let nextStatus: ApplicationStatus = prev.status
      if (outcome === 'Paid') {
        if (kind === 'Application fee') nextStatus = 'Fee paid'
        if (kind === 'Token fee') nextStatus = 'Verified, token paid'
      }
      return {
        ...prev,
        applicationFeePaid,
        tokenPaid,
        status: nextStatus,
        payments: [record, ...prev.payments],
      }
    })
    if (outcome === 'Paid') {
      notify(MESSAGES.paymentSuccess, 'success')
    } else {
      notify(MESSAGES.paymentFailed, 'error')
    }
    return record
  }

  const uploadDocument = (docId: string, fileName: string, fileSize: string) => {
    mutateActiveUser((prev) => ({
      ...prev,
      documents: prev.documents.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              status: 'Pending',
              fileName,
              fileSize,
              uploadedAt: new Date().toLocaleDateString('en-IN'),
              returnReason: undefined,
            }
          : doc
      ),
    }))
    notify(`${fileName} uploaded for verification`, 'success')
  }

  const setMarketingUpdates = (value: boolean) => {
    mutateActiveUser((prev) => ({ ...prev, marketingUpdates: value }))
    notify(
      value
        ? 'Admission updates enabled. You can withdraw anytime.'
        : 'Admission updates withdrawn.',
      'info'
    )
  }

  const previewStage: PortalContextValue['previewStage'] = (stage) => {
    mutateActiveUser((prev) => {
      if (stage === 'Registered') {
        return {
          ...prev,
          status: 'Registered',
          applicationFeePaid: false,
          docsVerified: false,
          tokenPaid: false,
          documents: initialDocs(),
        }
      }
      if (stage === 'Submitted') {
        return {
          ...prev,
          status: 'Submitted',
          applicationFeePaid: false,
          docsVerified: false,
          tokenPaid: false,
        }
      }
      if (stage === 'Fee paid') {
        return {
          ...prev,
          status: 'Fee paid',
          applicationFeePaid: true,
          docsVerified: false,
          tokenPaid: false,
          payments: prev.payments.some(
            (p) => p.kind === 'Application fee' && p.status === 'Paid'
          )
            ? prev.payments
            : [
                {
                  id: 'PAY-482910',
                  kind: 'Application fee',
                  amount: '[amount]',
                  status: 'Paid',
                  date: '30/12/2026',
                  reference: 'GW-SIM-8824112',
                },
              ],
        }
      }
      if (stage === 'Returned doc') {
        notify(
          MESSAGES.documentReturned(
            'Scan is blurry — please upload a clear copy showing all subject marks.'
          ),
          'error'
        )
        return {
          ...prev,
          status: 'Fee paid',
          applicationFeePaid: true,
          docsVerified: false,
          tokenPaid: false,
          documents: prev.documents.map((d) =>
            d.id === 'marks-12'
              ? {
                  ...d,
                  status: 'Returned' as const,
                  fileName: 'puc-marks-blurry.jpg',
                  fileSize: '1.1 MB',
                  uploadedAt: '30/12/2026',
                  returnReason:
                    'Scan is blurry — please upload a clear copy showing all subject marks.',
                }
              : d.required
                ? {
                    ...d,
                    status: 'Approved' as const,
                    fileName: `${d.id}.pdf`,
                    fileSize: '0.6 MB',
                    uploadedAt: '30/12/2026',
                  }
                : d
          ),
        }
      }
      if (stage === 'Verified ready') {
        return {
          ...prev,
          status: 'Fee paid',
          applicationFeePaid: true,
          docsVerified: true,
          tokenPaid: false,
          documents: prev.documents.map((d) =>
            d.required
              ? {
                  ...d,
                  status: 'Approved' as const,
                  fileName: d.fileName || `${d.id}.pdf`,
                  fileSize: d.fileSize || '0.5 MB',
                  uploadedAt: d.uploadedAt || '30/12/2026',
                  returnReason: undefined,
                }
              : d
          ),
        }
      }
      if (stage === 'Verified, token paid') {
        return {
          ...prev,
          status: 'Verified, token paid',
          applicationFeePaid: true,
          docsVerified: true,
          tokenPaid: true,
          documents: prev.documents.map((d) =>
            d.required
              ? {
                  ...d,
                  status: 'Approved' as const,
                  fileName: d.fileName || `${d.id}.pdf`,
                  fileSize: d.fileSize || '0.5 MB',
                  uploadedAt: d.uploadedAt || '30/12/2026',
                  returnReason: undefined,
                }
              : d
          ),
          payments: [
            {
              id: 'PAY-591024',
              kind: 'Token fee',
              amount: '[token amount]',
              status: 'Paid',
              date: '30/12/2026',
              reference: 'GW-SIM-9930124',
            },
            {
              id: 'PAY-482910',
              kind: 'Application fee',
              amount: '[amount]',
              status: 'Paid',
              date: '30/12/2026',
              reference: 'GW-SIM-8824112',
            },
          ],
        }
      }
      notify(MESSAGES.admitted, 'success')
      return {
        ...prev,
        status: 'Admitted',
        applicationFeePaid: true,
        docsVerified: true,
        tokenPaid: true,
        documents: prev.documents.map((d) =>
          d.required
            ? {
                ...d,
                status: 'Approved' as const,
                fileName: d.fileName || `${d.id}.pdf`,
                fileSize: d.fileSize || '0.5 MB',
                uploadedAt: d.uploadedAt || '30/12/2026',
                returnReason: undefined,
              }
            : d
        ),
        payments: [
          {
            id: 'PAY-591024',
            kind: 'Token fee',
            amount: '[token amount]',
            status: 'Paid',
            date: '30/12/2026',
            reference: 'GW-SIM-9930124',
          },
          {
            id: 'PAY-482910',
            kind: 'Application fee',
            amount: '[amount]',
            status: 'Paid',
            date: '30/12/2026',
            reference: 'GW-SIM-8824112',
          },
        ],
      }
    })
  }

  const resetDemo = () => {
    setAccounts([])
    setActiveAppId(null)
    setPendingOtp(null)
    localStorage.removeItem(ACCOUNTS_KEY)
    writeActiveAppId(null)
    notify('All local portal accounts cleared', 'info')
  }

  return (
    <PortalContext.Provider
      value={{
        user,
        isAuthenticated,
        registeredCount: accounts.length,
        toasts,
        isOffline,
        notify,
        dismissToast,
        registerUser,
        loginWithPassword,
        sendLoginOtp,
        loginWithOtp,
        resetPassword,
        logoutUser,
        updateDraft,
        submitApplication,
        recordPayment,
        uploadDocument,
        setMarketingUpdates,
        previewStage,
        resetDemo,
      }}
    >
      {children}
    </PortalContext.Provider>
  )
}

export function usePortal() {
  const ctx = useContext(PortalContext)
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider')
  return ctx
}
