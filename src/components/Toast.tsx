import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { usePortal } from '../context/PortalContext'

export function ToastRegion() {
  const { toasts, dismissToast } = usePortal()
  if (toasts.length === 0) return null

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="no-print fixed bottom-20 md:bottom-6 right-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.tone === 'success'
            ? CheckCircle2
            : toast.tone === 'error'
              ? AlertCircle
              : Info
        const styles =
          toast.tone === 'success'
            ? 'border-success/30 bg-white text-deep-teal'
            : toast.tone === 'error'
              ? 'border-danger/35 bg-danger-bg text-danger'
              : 'border-line bg-white text-deep-teal'

        return (
          <div
            key={toast.id}
            role="status"
            className={`animate-fade-in flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${styles}`}
          >
            <Icon
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                toast.tone === 'success'
                  ? 'text-success'
                  : toast.tone === 'error'
                    ? 'text-danger'
                    : 'text-teal'
              }`}
              aria-hidden="true"
            />
            <p className="flex-1 text-sm font-medium leading-snug">{toast.text}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="rounded p-0.5 text-muted hover:text-deep-teal"
              aria-label="Dismiss message"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
