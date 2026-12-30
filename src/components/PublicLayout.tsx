import { ArrowRight, ChevronDown, FileEdit, Mail, Menu, MessageCircle, Phone, Search, WifiOff, X } from './Icons'
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { usePortal } from '../context/PortalContext'
import { COLLEGES, MESSAGES, SITE } from '../data/siteData'
import { FloatingDock } from './FloatingDock'
import { Logo } from './Logo'
import { ScrollProgressBar } from './Motion3D'
import { QuickSearchModal } from './QuickSearchModal'
import { ToastRegion } from './Toast'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/campus-life', label: 'Campus' },
  { to: '/news', label: 'News' },
  { to: '/contact', label: 'Contact' },
]

export function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [coursesMenuOpen, setCoursesMenuOpen] = useState(false)
  const { isOffline, isAuthenticated } = usePortal()
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.slice(1)
      window.setTimeout(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 120)
      return
    }
    window.scrollTo(0, 0)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="flex min-h-screen flex-col bg-off-white text-ink">
      <ScrollProgressBar />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-ui focus:text-sm focus:font-semibold focus:text-deep-teal"
      >
        Skip to main content
      </a>

      {isOffline && (
        <div
          role="alert"
          className="no-print flex items-center justify-center gap-2 bg-danger px-4 py-2 text-sm font-medium text-white"
        >
          <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{MESSAGES.offline}</span>
        </div>
      )}

      {/* Sticky white header */}
      <header className="no-print sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
        <div className="container-smh flex h-[64px] items-center justify-between gap-3 xl:gap-6">
          <Link
            to="/"
            aria-label="SMH Group of Institutions Home"
            className="shrink-0"
          >
            <Logo />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex shrink-0 items-center gap-0.5 xl:gap-1"
          >
            {NAV_LINKS.map((item) =>
              item.to === '/courses' ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setCoursesMenuOpen(true)}
                  onMouseLeave={() => setCoursesMenuOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={coursesMenuOpen}
                    onClick={() => setCoursesMenuOpen((o) => !o)}
                    className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-2 font-ui text-[13.5px] xl:text-[14px] font-medium transition-colors cursor-pointer ${
                      location.pathname.startsWith('/courses') ||
                      location.pathname.startsWith('/colleges')
                        ? 'bg-mint text-deep-teal'
                        : 'text-ink/85 hover:bg-mint-soft hover:text-deep-teal'
                    }`}
                  >
                    <span>Courses</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform ${
                        coursesMenuOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {coursesMenuOpen && (
                    <div className="animate-fade-in absolute left-0 top-full pt-2 z-50 w-[330px]">
                      <div className="overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-2xl">
                        {COLLEGES.map((col) => (
                          <Link
                            key={col.slug}
                            to={`/colleges/${col.slug}`}
                            onClick={() => setCoursesMenuOpen(false)}
                            className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-mint-soft"
                          >
                            <span
                              className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full"
                              style={{ backgroundColor: col.accentHex }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <p className="font-ui text-[13.5px] font-semibold text-deep-teal leading-snug">
                                {col.name}
                              </p>
                              <p className="text-xs text-muted">
                                {col.courseCodes.join(' · ')}
                              </p>
                            </div>
                          </Link>
                        ))}
                        <div className="mt-1 border-t border-line pt-1">
                          <Link
                            to="/courses"
                            onClick={() => setCoursesMenuOpen(false)}
                            className="flex items-center justify-between rounded-xl px-3 py-2 font-ui text-xs font-semibold text-teal hover:bg-mint-soft"
                          >
                            <span>View &amp; compare all 6 courses</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `shrink-0 whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-2 font-ui text-[13.5px] xl:text-[14px] font-medium transition-colors ${
                      isActive
                        ? 'bg-mint text-deep-teal'
                        : 'text-ink/85 hover:bg-mint-soft hover:text-deep-teal'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="hidden lg:flex shrink-0 items-center gap-2 whitespace-nowrap">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search site (Ctrl+K)"
              title="Search (Ctrl+K)"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line text-deep-teal hover:bg-mint-soft transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              to={isAuthenticated ? '/dashboard' : '/login'}
              className="shrink-0 whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-2 font-ui text-[13.5px] xl:text-[14px] font-medium text-teal hover:bg-mint-soft transition-colors"
            >
              {isAuthenticated ? 'Dashboard' : 'Log in'}
            </Link>
            <Link to="/apply" className="btn-primary shrink-0 whitespace-nowrap px-4 xl:px-5">
              Apply now
            </Link>
          </div>

          {/* Mobile search + menu buttons */}
          <div className="flex items-center gap-1.5 lg:hidden shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses and pages"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-deep-teal hover:bg-mint-soft"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-deep-teal hover:bg-mint-soft"
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <nav
            id="mobile-drawer"
            aria-label="Mobile navigation"
            className="animate-fade-in max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-line bg-white shadow-xl lg:hidden"
          >
            <div className="container-smh flex flex-col gap-1 py-4">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 font-ui text-[15px] font-medium ${
                      isActive ? 'bg-mint text-deep-teal' : 'text-ink hover:bg-mint-soft'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-4">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/login'}
                  onClick={() => setMenuOpen(false)}
                  className="btn-secondary w-full"
                >
                  {isAuthenticated ? 'Dashboard' : 'Log in'}
                </Link>
                <Link
                  to="/apply"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary w-full"
                >
                  Apply now
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-mint-soft px-4 py-3 text-xs font-ui text-deep-teal">
                <a href={`tel:${SITE.primaryPhoneTel}`} className="font-semibold hover:underline">
                  {SITE.primaryPhone}
                </a>
                <a
                  href={SITE.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#1E7E53] hover:underline"
                >
                  WhatsApp desk →
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 pb-[84px] md:pb-0">
        <Outlet />
      </main>

      {/* Quick Admissions Helpline Band above footer */}
      <section className="no-print border-t border-teal/15 bg-teal text-white">
        <div className="container-smh py-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-ui text-xs font-semibold uppercase tracking-wider text-amber">
              Admissions Helpline
            </p>
            <p className="text-sm text-mint/90">
              Speak directly with our counselling desk for eligibility, intakes and campus visits.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-ui">
            <a href={`tel:${SITE.primaryPhoneTel}`} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber">
              <Phone className="h-4 w-4 text-amber" aria-hidden="true" />
              {SITE.primaryPhone}
            </a>
            <a href={`tel:${SITE.secondaryPhoneTel}`} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber">
              {SITE.secondaryPhone}
            </a>
            <a href={`mailto:${SITE.emailDisplay}`} className="inline-flex items-center gap-1.5 text-mint/90 hover:text-amber">
              <Mail className="h-4 w-4 text-amber" aria-hidden="true" />
              {SITE.emailDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Deep teal footer */}
      <footer className="no-print bg-deep-teal text-mint">
        <div className="container-smh py-10 md:py-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <Logo inverted />
              <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-mint/80">
                Physiotherapy · Allied Health Sciences · Nursing · Occupational Therapy.
              </p>
              <p className="mt-4 text-[14px] leading-relaxed text-mint/75">
                {SITE.address}
              </p>
              <p className="mt-2 text-[14px] text-mint/85 flex flex-wrap gap-x-2 gap-y-1">
                <a href={`tel:${SITE.primaryPhoneTel}`} className="hover:text-amber transition-colors">
                  {SITE.primaryPhone}
                </a>
                <span>/</span>
                <a href={`tel:${SITE.secondaryPhoneTel}`} className="hover:text-amber transition-colors">
                  {SITE.secondaryPhone}
                </a>
              </p>
              <p className="mt-1 text-[14px] text-mint/85">
                <a href={SITE.emailHref} className="hover:text-amber transition-colors">
                  {SITE.emailDisplay}
                </a>
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-amber">
                Colleges
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {COLLEGES.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to={`/colleges/${c.slug}`}
                      className="text-mint/85 transition-colors hover:text-white hover:underline underline-offset-4"
                    >
                      {c.shortTitle === 'Occupational Th.'
                        ? 'Occupational Therapy'
                        : c.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-amber">
                Explore
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li>
                  <Link to="/courses" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Courses
                  </Link>
                </li>
                <li>
                  <Link to="/admissions" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Admissions
                  </Link>
                </li>
                <li>
                  <Link to="/campus-life" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Campus life
                  </Link>
                </li>
                <li>
                  <Link to="/news" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    News & events
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-ui text-sm font-semibold uppercase tracking-wider text-amber">
                Policies & Help
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li>
                  <Link to="/faqs" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    FAQs
                  </Link>
                </li>
                <li>
                  <Link to="/privacy" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Privacy policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Terms & conditions
                  </Link>
                </li>
                <li>
                  <Link to="/refunds" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Refund policy
                  </Link>
                </li>
                <li>
                  <Link to="/anti-ragging" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Anti-ragging
                  </Link>
                </li>
                <li>
                  <Link to="/grievance" className="text-mint/85 hover:text-white hover:underline underline-offset-4">
                    Grievance redressal
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-mint/70 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 {SITE.brandName} · {SITE.trustName}</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <Link to="/login" className="hover:text-white">
                Applicant portal
              </Link>
              <span>·</span>
              <Link to="/contact" className="hover:text-white">
                Admissions desk
              </Link>
            </p>
          </div>
        </div>
      </footer>

      {/* Mobile fixed 4-action bar: Call, WhatsApp, Enquire & Apply */}
      <nav
        aria-label="Quick mobile actions"
        className="no-print fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 gap-1.5 border-t border-line bg-white/95 px-2 pt-2 backdrop-blur-md shadow-[0_-6px_20px_-10px_rgba(10,53,52,0.18)] md:hidden"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <a
          href={SITE.phoneHref}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl border border-teal/30 bg-white px-1 py-1.5 font-ui text-[11px] font-medium text-teal whitespace-nowrap active:bg-mint"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call</span>
        </a>
        <a
          href={SITE.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-[#1E7E53] px-1 py-1.5 font-ui text-[11px] font-medium text-white whitespace-nowrap active:bg-[#196B46]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/contact#enquiry-form"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-mint px-1 py-1.5 font-ui text-[11px] font-medium text-deep-teal whitespace-nowrap active:bg-line"
        >
          <FileEdit className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
        <Link
          to="/apply"
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl bg-amber px-1 py-1.5 font-ui text-[11px] font-semibold text-deep-teal whitespace-nowrap active:bg-amber-hover"
        >
          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-deep-teal text-[10px] font-bold text-amber" aria-hidden="true">
            →
          </span>
          <span>Apply</span>
        </Link>
      </nav>

      <QuickSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <FloatingDock />
      <ToastRegion />
    </div>
  )
}
