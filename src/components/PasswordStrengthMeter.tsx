import { Check } from 'lucide-react'

export function PasswordStrengthMeter({ password }: { password: string }) {
  if (!password) return null

  const checks = [
    { label: '8+ characters', ok: password.length >= 8 },
    { label: 'Uppercase letter', ok: /[A-Z]/.test(password) },
    { label: 'Number', ok: /\d/.test(password) },
    { label: 'Symbol (!@#...)', ok: /[^A-Za-z0-9]/.test(password) },
  ]
  const score = checks.filter((c) => c.ok).length

  const meta =
    score <= 1
      ? { label: 'Weak', bar: 'bg-danger', pct: '25%' }
      : score === 2
        ? { label: 'Fair', bar: 'bg-amber', pct: '50%' }
        : score === 3
          ? { label: 'Good', bar: 'bg-teal', pct: '75%' }
          : { label: 'Strong', bar: 'bg-success', pct: '100%' }

  return (
    <div className="mt-2.5 space-y-2">
      <div className="flex items-center justify-between text-xs font-ui">
        <span className="text-muted">Password strength</span>
        <span className="font-semibold text-deep-teal">{meta.label}</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-line">
        <div
          className={`h-full rounded-full transition-all duration-300 ${meta.bar}`}
          style={{ width: meta.pct }}
        />
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] font-ui">
        {checks.map((c) => (
          <span
            key={c.label}
            className={`inline-flex items-center gap-1 ${
              c.ok ? 'text-success font-medium' : 'text-muted'
            }`}
          >
            <Check className={`h-3 w-3 ${c.ok ? 'opacity-100' : 'opacity-30'}`} aria-hidden="true" />
            {c.label}
          </span>
        ))}
      </div>
    </div>
  )
}
