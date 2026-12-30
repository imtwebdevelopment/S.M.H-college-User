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
        : 'h-9 w-9 sm:h-10 sm:w-10'

  const isDefaultBrand = !label

  return (
    <span className="inline-flex shrink-0 items-center gap-2 sm:gap-2.5 select-none whitespace-nowrap">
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
      <span className="flex shrink-0 flex-col leading-none">
        <span
          className={`font-serif text-[15px] xl:text-[17px] font-bold tracking-tight whitespace-nowrap ${
            inverted ? 'text-white' : 'text-deep-teal'
          }`}
        >
          {isDefaultBrand ? (
            <>
              <span className="xl:hidden">SMH Colleges</span>
              <span className="hidden xl:inline">{SITE.brandName}</span>
            </>
          ) : (
            label
          )}
        </span>
        <span
          className={`mt-1 font-ui text-[9px] xl:text-[10px] font-medium uppercase tracking-[0.1em] xl:tracking-[0.12em] whitespace-nowrap ${
            inverted ? 'text-amber' : 'text-muted'
          }`}
        >
          {SITE.trustName}
        </span>
      </span>
    </span>
  )
}
