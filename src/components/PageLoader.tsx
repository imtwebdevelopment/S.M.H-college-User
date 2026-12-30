export function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 px-4 py-16"
    >
      <img
        src="/images/smh-official-logo.jpg"
        alt=""
        aria-hidden="true"
        className="h-12 w-12 rounded-xl bg-white p-1 object-contain shadow-sm ring-1 ring-line animate-pulse"
      />
      <p className="font-ui text-xs font-medium text-muted">Loading...</p>
    </div>
  )
}
