import { SITE } from '../data/siteData'

interface LogoProps {
  inverted?: boolean
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

export function Logo({ inverted = false, label, size = 'md' }: LogoProps) {
  const imgSize =
    size === 'lg'
      ? 'h-12 w-12 sm:h-14 sm:w-14'
      : size === 'sm'
        ? 'h-9 w-9'
        : 'h-9 w-9 sm:h-11 sm:w-11'

  const isDefaultBrand = !label

  return (
    <span className="inline-flex min-w-0 items-center gap-2 sm:gap-2.5 select-none">
      <span
        className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-sm ${
          inverted ? 'ring-1 ring-white/25' : 'ring-1 ring-line'
        } ${imgSize}`}
      >
        <img
          src="/images/smh-official-logo.jpg"
          alt="SMH Group of Institutions — Sugnana Education Trust logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={`truncate font-serif text-[15px] sm:text-[17px] font-bold tracking-tight ${
            inverted ? 'text-white' : 'text-deep-teal'
          }`}
        >
          {isDefaultBrand ? (
            <>
              <span className="sm:hidden">SMH Institutions</span>
              <span className="hidden sm:inline">{SITE.brandName}</span>
            </>
          ) : (
            label
          )}
        </span>
        <span
          className={`mt-1 truncate font-ui text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.12em] ${
            inverted ? 'text-amber' : 'text-muted'
          }`}
        >
          {SITE.trustName}
        </span>
      </span>
    </span>
  )
}
