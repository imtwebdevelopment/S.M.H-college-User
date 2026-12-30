import { Check } from 'lucide-react'
import { ADMISSION_STEPS } from '../data/siteData'

interface StepperProps {
  /** Number of completed/active step (1..5). Step 1..currentStep are teal; rest muted. */
  currentStep?: number
  /** Show active ring around the current step */
  highlightCurrent?: boolean
  compact?: boolean
}

export function Stepper({
  currentStep = 2,
  highlightCurrent = false,
  compact = false,
}: StepperProps) {
  return (
    <ol
      aria-label="Five-step admission process"
      className={`grid grid-cols-5 ${compact ? '' : 'py-2'}`}
    >
      {ADMISSION_STEPS.map((step, index) => {
        const isDone = step.number < currentStep
        const isCurrent = step.number === currentStep
        const isActive = isDone || isCurrent
        const leftFilled = index > 0 && step.number <= currentStep
        const rightFilled = index < ADMISSION_STEPS.length - 1 && step.number < currentStep

        return (
          <li
            key={step.number}
            className="relative flex flex-col items-center px-0.5 text-center sm:px-2"
          >
            {/* Left connector half */}
            {index > 0 && (
              <span
                aria-hidden="true"
                className={`absolute top-4 sm:top-[18px] left-0 w-1/2 h-[2px] ${
                  leftFilled ? 'bg-teal' : 'bg-line'
                }`}
              />
            )}
            {/* Right connector half */}
            {index < ADMISSION_STEPS.length - 1 && (
              <span
                aria-hidden="true"
                className={`absolute top-4 sm:top-[18px] right-0 w-1/2 h-[2px] ${
                  rightFilled ? 'bg-teal' : 'bg-line'
                }`}
              />
            )}
            <span
              className={`relative z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full font-ui text-xs sm:text-sm font-semibold transition-colors ${
                isDone
                  ? 'bg-deep-teal text-white'
                  : isCurrent
                    ? highlightCurrent
                      ? 'bg-teal text-white ring-4 ring-amber/35'
                      : 'bg-teal text-white'
                    : 'bg-line text-muted'
              }`}
            >
              {isDone && highlightCurrent ? (
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              ) : (
                step.number
              )}
            </span>
            <span
              className={`mt-2 font-ui text-[10px] sm:text-xs font-medium leading-tight ${
                isActive ? 'text-deep-teal' : 'text-muted'
              }`}
            >
              {step.title}
            </span>
            {!compact && (
              <span className="mt-0.5 hidden sm:block text-xs text-muted leading-tight">
                {step.short}
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
