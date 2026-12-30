import { ArrowLeft, HelpCircle, LogOut, WifiOff } from 'lucide-react'
import { useEffect } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { usePortal } from '../context/PortalContext'
import { MESSAGES, PORTAL_INSTRUCTIONS, SITE } from '../data/siteData'
import { Logo } from './Logo'
import { ToastRegion } from './Toast'

const PORTAL_NAV = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/application', label: 'Application' },
  { to: '/payment', label: 'Payments' },
  { to: '/documents', label: 'Documents' },
  { to: '/admission-letter', label: 'Admission letter' },
]

export function PortalLayout() {
  const { isAuthenticated, user, logoutUser, isOffline } = usePortal()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  return (
    <div className="flex min-h-screen flex-col bg-off-white text-ink">
      {isOffline && (
        <div
          role="alert"
          className="no-print flex items-center justify-center gap-2 bg-danger px-4 py-2 text-sm font-medium text-white"
        >
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{MESSAGES.offline}</span>
        </div>
      )}

      {/* Portal header (p. 11–13) */}
      <header className="no-print sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="container-smh flex h-[64px] sm:h-[72px] items-center justify-between gap-2 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <Link to={isAuthenticated ? '/dashboard' : '/'} aria-label="SMH Admissions" className="min-w-0 shrink">
              <Logo label={SITE.portalName} />
            </Link>
            <Link
              to="/"
              className="hidden sm:inline-flex shrink-0 items-center gap-1 text-sm font-ui font-medium text-muted hover:text-deep-teal"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Main site
            </Link>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {isAuthenticated && user ? (
              <>
                <span className="hidden md:inline text-sm text-muted">
                  ID: <strong className="text-deep-teal">{user.applicationId}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 sm:px-3 py-2 font-ui text-xs sm:text-sm font-medium text-deep-teal hover:bg-mint-soft"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Log out</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <Link
                  to="/login"
                  className="rounded-lg px-2.5 sm:px-3 py-2 font-ui text-xs sm:text-sm font-medium text-teal hover:bg-mint-soft"
                >
                  Log in
                </Link>
                <Link to="/register" className="btn-primary min-h-[38px] sm:min-h-[40px] py-1.5 px-3 sm:px-4 text-xs sm:text-sm">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Authenticated sub-navigation — wraps cleanly with zero horizontal scrollbar */}
        {isAuthenticated && (
          <div className="border-t border-line bg-off-white/70">
            <nav
              aria-label="Applicant portal navigation"
              className="container-smh flex flex-wrap gap-1.5 py-2"
            >
              {PORTAL_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 font-ui text-xs sm:text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'bg-deep-teal text-white'
                        : 'text-ink/80 hover:bg-mint hover:text-deep-teal'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 container-smh py-8 md:py-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8 min-w-0">
            <Outlet />
          </div>

          {/* Help & instructions panel shown on every portal screen (p. 4 & p. 12) */}
          <aside className="no-print lg:col-span-4 lg:sticky lg:top-[132px] space-y-4">
            <div className="card-smh rounded-2xl overflow-hidden shadow-sm">
              <div className="relative h-28 overflow-hidden bg-deep-teal">
                <img
                  src="/images/hero-campus.jpg"
                  alt="SMH Colleges campus"
                  className="h-full w-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-teal/90 via-deep-teal/40 to-transparent" />
                <div className="absolute bottom-3 left-5 right-5 flex items-center gap-2.5 text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber text-deep-teal">
                    <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="font-ui text-[15px] font-semibold text-white">
                    Instructions &amp; help
                  </h2>
                </div>
              </div>
              <div className="p-5 md:p-6">
                <ul className="space-y-2.5 text-[15px] text-ink list-disc pl-5">
                  {PORTAL_INSTRUCTIONS.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  <Link to="/faqs" className="font-ui text-sm font-semibold text-teal hover:underline underline-offset-4">
                    Read FAQs
                  </Link>
                  <span className="text-muted">·</span>
                  <Link to="/contact" className="font-ui text-sm font-semibold text-teal hover:underline underline-offset-4">
                    Contact admissions
                  </Link>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-amber/35 bg-warning-bg px-4 py-3 text-sm text-warning">
              <strong>Portal security note:</strong> Accounts and SHA-256 hashed passwords are
              verified locally in this browser. Connect a backend API, DLT SMS gateway, and payment
              server before accepting real applicants.
            </div>
          </aside>
        </div>
      </main>

      <footer className="no-print border-t border-line bg-white py-5">
        <div className="container-smh flex flex-col gap-2 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{SITE.brandName} · Applicant Portal</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy" className="hover:text-deep-teal">
              Privacy
            </Link>
            <Link to="/terms" className="hover:text-deep-teal">
              Terms
            </Link>
            <Link to="/refunds" className="hover:text-deep-teal">
              Refunds
            </Link>
          </div>
        </div>
      </footer>

      <ToastRegion />
    </div>
  )
}
