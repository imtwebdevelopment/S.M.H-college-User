import { Compass } from '../components/Icons'
import { Link } from 'react-router-dom'
import { MESSAGES } from '../data/siteData'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFoundPage() {
  usePageMeta('Page not found', MESSAGES.notFound)

  return (
    <div className="animate-fade-in container-smh py-20 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-teal">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </span>
      <h1 className="mt-6 font-serif text-[32px] md:text-[40px]">Page not found</h1>
      <p className="mt-3 text-[17px] text-muted">{MESSAGES.notFound}</p>
      <div className="mt-7">
        <Link to="/" className="btn-primary">
          Go to Home
        </Link>
      </div>
    </div>
  )
}
