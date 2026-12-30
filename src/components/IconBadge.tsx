import type { ReactNode } from 'react'

type BadgeTone = 'teal' | 'amber' | 'deep' | 'mint'

const TONE_MAP: Record<BadgeTone, string> = {
  teal: 'bg-gradient-to-br from-mint via-mint-soft to-white text-teal ring-1 ring-teal/15 shadow-[0_6px_16px_-8px_rgba(15,76,74,0.35)]',
  amber: 'bg-gradient-to-br from-amber/28 via-warning-bg to-white text-deep-teal ring-1 ring-amber/35 shadow-[0_6px_16px_-8px_rgba(232,161,58,0.45)]',
  deep: 'bg-gradient-to-br from-deep-teal to-teal text-amber ring-1 ring-white/15 shadow-[0_8px_18px_-8px_rgba(10,53,52,0.5)]',
  mint: 'bg-white/12 text-amber ring-1 ring-white/20 backdrop-blur-sm',
}

/** Distinctive layered duotone squircle badge for feature, value & discipline icons */
export function IconBadge({
  children,
  tone = 'teal',
  size = 'md',
  className = '',
}: {
  children: ReactNode
  tone?: BadgeTone
  size?: 'sm' | 'md' | 'lg'
  className?: string
}) {
  const dims =
    size === 'sm'
      ? 'h-9 w-9 rounded-xl'
      : size === 'lg'
        ? 'h-13 w-13 rounded-2xl'
        : 'h-11 w-11 rounded-[14px]'

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center transition-transform duration-200 group-hover:-translate-y-0.5 ${dims} ${TONE_MAP[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
