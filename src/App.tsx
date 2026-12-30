import { MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { IconContext } from './components/Icons'
import { PageLoader } from './components/PageLoader'
import { PortalLayout } from './components/PortalLayout'
import { ApplyGate, ProtectedRoute } from './components/ProtectedRoute'
import { PublicLayout } from './components/PublicLayout'
import { PortalProvider } from './context/PortalContext'
import { HomePage } from './pages/HomePage'

// Route-level code splitting for faster mobile initial load
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
)
const AdmissionsPage = lazy(() =>
  import('./pages/AdmissionsPage').then((m) => ({ default: m.AdmissionsPage }))
)
const CampusPage = lazy(() =>
  import('./pages/CampusPage').then((m) => ({ default: m.CampusPage }))
)
const CollegePage = lazy(() =>
  import('./pages/CollegePage').then((m) => ({ default: m.CollegePage }))
)
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
)
const CoursesPage = lazy(() =>
  import('./pages/CoursesPage').then((m) => ({ default: m.CoursesPage }))
)
const LegalPage = lazy(() =>
  import('./pages/LegalPage').then((m) => ({ default: m.LegalPage }))
)
const NewsPage = lazy(() =>
  import('./pages/NewsPage').then((m) => ({ default: m.NewsPage }))
)
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
)
const AdmissionLetterPage = lazy(() =>
  import('./pages/portal/AdmissionLetterPage').then((m) => ({ default: m.AdmissionLetterPage }))
)
const ApplicationPage = lazy(() =>
  import('./pages/portal/ApplicationPage').then((m) => ({ default: m.ApplicationPage }))
)
const DashboardPage = lazy(() =>
  import('./pages/portal/DashboardPage').then((m) => ({ default: m.DashboardPage }))
)
const DocumentsPage = lazy(() =>
  import('./pages/portal/DocumentsPage').then((m) => ({ default: m.DocumentsPage }))
)
const ForgotPasswordPage = lazy(() =>
  import('./pages/portal/ForgotPasswordPage').then((m) => ({ default: m.ForgotPasswordPage }))
)
const LoginPage = lazy(() =>
  import('./pages/portal/LoginPage').then((m) => ({ default: m.LoginPage }))
)
const PaymentPage = lazy(() =>
  import('./pages/portal/PaymentPage').then((m) => ({ default: m.PaymentPage }))
)
const RegisterPage = lazy(() =>
  import('./pages/portal/RegisterPage').then((m) => ({ default: m.RegisterPage }))
)

export default function App() {
  return (
    <IconContext.Provider value={{ weight: 'duotone' }}>
      <MotionConfig reducedMotion="user">
      <PortalProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              {/* Public website routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/colleges/:slug" element={<CollegePage />} />
                <Route path="/admissions" element={<AdmissionsPage />} />
                <Route path="/campus-life" element={<CampusPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faqs" element={<LegalPage slug="faqs" />} />
                <Route path="/privacy" element={<LegalPage slug="privacy" />} />
                <Route path="/terms" element={<LegalPage slug="terms" />} />
                <Route path="/refunds" element={<LegalPage slug="refunds" />} />
                <Route path="/anti-ragging" element={<LegalPage slug="anti-ragging" />} />
                <Route path="/grievance" element={<LegalPage slug="grievance" />} />
                <Route path="*" element={<NotFoundPage />} />
              </Route>

              {/* Login-gated apply shortcut */}
              <Route path="/apply" element={<ApplyGate />} />

              {/* Applicant portal routes */}
              <Route element={<PortalLayout />}>
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/application"
                  element={
                    <ProtectedRoute>
                      <ApplicationPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/payment"
                  element={
                    <ProtectedRoute>
                      <PaymentPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/documents"
                  element={
                    <ProtectedRoute>
                      <DocumentsPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/admission-letter"
                  element={
                    <ProtectedRoute>
                      <AdmissionLetterPage />
                    </ProtectedRoute>
                  }
                />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </PortalProvider>
    </MotionConfig>
    </IconContext.Provider>
  )
}
