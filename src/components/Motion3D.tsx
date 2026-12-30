import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef, type MouseEvent, type ReactNode } from 'react'

/** Top scroll progress indicator tied to page scroll */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="no-print fixed top-0 left-0 right-0 z-[60] h-[3px] bg-gradient-to-r from-teal via-amber to-deep-teal pointer-events-none"
    />
  )
}

/** 3D scroll-revealed entrance for headings, copy blocks, grids and cards */
export function Reveal3D({
  children,
  delay = 0,
  className = '',
  y = 32,
  rotateX = 14,
}: {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
  rotateX?: number
}) {
  return (
    <div style={{ perspective: '1200px' }} className={`overflow-x-clip ${className}`}>
      <motion.div
        initial={{ opacity: 0, y, rotateX, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.16 }}
        transition={{
          duration: 0.65,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/** Scroll-linked continuous 3D parallax / tilt container */
export function ScrollTilt3D({
  children,
  className = '',
  tiltRange = 8,
  yRange = 36,
}: {
  children: ReactNode
  className?: string
  tiltRange?: number
  yRange?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  const rotateX = useTransform(smooth, [0, 0.5, 1], [tiltRange, 0, -tiltRange * 0.6])
  const y = useTransform(smooth, [0, 1], [yRange, -yRange])
  const scale = useTransform(smooth, [0, 0.45, 1], [0.95, 1.01, 0.98])

  return (
    <div ref={ref} style={{ perspective: '1400px' }} className={`overflow-x-clip ${className}`}>
      <motion.div
        style={{
          rotateX,
          y,
          scale,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  )
}

/** Interactive mouse-driven 3D tilt card with subtle light sheen */
export function TiltCard3D({
  children,
  className = '',
  maxTilt = 8,
}: {
  children: ReactNode
  className?: string
  maxTilt?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)

  const rotateY = useSpring(useTransform(mx, [0, 1], [-maxTilt, maxTilt]), {
    stiffness: 240,
    damping: 22,
  })
  const rotateX = useSpring(useTransform(my, [0, 1], [maxTilt, -maxTilt]), {
    stiffness: 240,
    damping: 22,
  })
  const sheenBg = useTransform(
    [mx, my],
    ([x, y]: number[]) =>
      `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(232,161,58,0.16), transparent 58%)`
  )

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    mx.set((e.clientX - rect.left) / rect.width)
    my.set((e.clientY - rect.top) / rect.height)
  }

  const handleLeave = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <div style={{ perspective: '1000px' }} className="h-full">
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBg }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </motion.div>
    </div>
  )
}

/** Smooth continuous 3D background parallax for hero image */
export function HeroParallaxStage({
  imageSrc,
  imageAlt,
  children,
}: {
  imageSrc: string
  imageAlt: string
  children: ReactNode
}) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%'])
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.14])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0px', '32px'])
  const contentRotateX = useTransform(scrollYProgress, [0, 1], [0, 6])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])

  return (
    <section
      ref={ref}
      style={{ perspective: '1400px' }}
      className="relative overflow-hidden bg-deep-teal text-white min-h-[460px] sm:min-h-[500px] lg:min-h-[520px] flex items-center"
    >
      {/* Full-bleed parallax real image */}
      <motion.div
        style={{ y: imgY, scale: imgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          className="h-full w-full object-cover object-[62%_center] sm:object-center"
        />
        {/* Crisp editorial overlay tuned for both mobile vertical & desktop horizontal balance */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#05201F]/88 via-[#072B2A]/78 to-[#05201F]/90 lg:bg-gradient-to-r lg:from-[#05201F]/94 lg:via-[#0A3534]/76 lg:to-[#0A3534]/38"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-t from-[#05201F]/72 via-transparent to-[#05201F]/28"
        />
      </motion.div>

      {/* Ambient 3D floating ring accents */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -14, 0], rotateZ: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[7%] top-[14%] z-[1] hidden h-48 w-48 rounded-full border border-amber/25 bg-amber/8 blur-[1px] lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 14, 0], x: [0, -8, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[20%] bottom-[10%] z-[1] hidden h-28 w-28 rounded-full border border-mint/20 bg-teal/25 blur-[1px] lg:block"
      />

      {/* Foreground 3D content */}
      <motion.div
        style={{
          y: contentY,
          rotateX: contentRotateX,
          opacity: contentOpacity,
          transformStyle: 'preserve-3d',
        }}
        className="container-smh relative z-10 py-10 sm:py-12 lg:py-14 will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  )
}
