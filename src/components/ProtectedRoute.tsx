import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { usePortal } from '../context/PortalContext'

/** Redirects unauthenticated visitors to /login and preserves their intended destination. */
export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated } = usePortal()
  const location = useLocation()

  if (!isAuthenticated) {
    const next = encodeURIComponent(`${location.pathname}${location.search}`)
    return <Navigate to={`/login?next=${next}`} replace />
  }

  return <>{children}</>
}

/** Smart /apply entry route: once logged in, goes to /application; otherwise prompts login first. */
export function ApplyGate() {
  const { isAuthenticated } = usePortal()
  const location = useLocation()
  const target = `/application${location.search}`

  if (!isAuthenticated) {
    const next = encodeURIComponent(target)
    return <Navigate to={`/login?next=${next}`} replace />
  }

  return <Navigate to={target} replace />
}
