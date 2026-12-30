export type MediaVariant =
  | 'campus'
  | 'library'
  | 'skill-lab'
  | 'clinical'
  | 'safety'
  | 'chairman'
  | 'allied-lab'
  | 'nursing'
  | 'ot-studio'

const IMAGE_MAP: Record<MediaVariant, { src: string; alt: string }> = {
  campus: {
    src: '/images/hero-campus.jpg',
    alt: 'SMH Colleges modern health sciences campus courtyard in morning sunlight',
  },
  library: {
    src: '/images/library.jpg',
    alt: 'Health sciences students studying textbooks and laptops in a bright modern library',
  },
  'skill-lab': {
    src: '/images/skill-lab.jpg',
    alt: 'Physiotherapy faculty guiding students with an anatomical spine model in the skills laboratory',
  },
  clinical: {
    src: '/images/nursing-care.jpg',
    alt: 'Senior healthcare mentor guiding nursing students during supervised clinical training',
  },
  safety: {
    src: '/images/campus-hostel.jpg',
    alt: 'Safe sunlit academic campus corridor and student courtyard',
  },
  chairman: {
    src: '/images/chairman-portrait.jpg',
    alt: 'Dignified portrait of SMH Colleges leadership (illustrative placeholder pending approval)',
  },
  'allied-lab': {
    src: '/images/allied-lab.jpg',
    alt: 'Allied health sciences students working at a modern clinical laboratory bench',
  },
  nursing: {
    src: '/images/nursing-care.jpg',
    alt: 'Nursing faculty demonstrating bedside patient care techniques to students',
  },
  'ot-studio': {
    src: '/images/ot-studio.jpg',
    alt: 'Occupational therapy students practising rehabilitation and hand therapy activities',
  },
}

interface EditorialMediaProps {
  variant: MediaVariant
  caption?: string
  aspect?: string
  accentHex?: string
  className?: string
  priority?: boolean
}

export function EditorialMedia({
  variant,
  caption,
  aspect = 'aspect-[4/3]',
  accentHex,
  className = '',
  priority = false,
}: EditorialMediaProps) {
  const media = IMAGE_MAP[variant]

  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl border border-line/80 bg-deep-teal/5 shadow-sm ${aspect} ${className}`}
    >
      <img
        src={media.src}
        alt={caption || media.alt}
        loading={priority ? 'eager' : 'lazy'}
        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />
      {accentHex && (
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-1 w-full"
          style={{ backgroundColor: accentHex }}
        />
      )}
      {caption && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#062423]/78 via-[#062423]/30 to-transparent"
          />
          <figcaption className="absolute bottom-3 left-4 right-4 font-ui text-xs sm:text-[13px] font-medium text-white drop-shadow-sm">
            {caption}
          </figcaption>
        </>
      )}
    </figure>
  )
}
