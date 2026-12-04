import { motion } from 'framer-motion'
import { PASS_HEALTH_THRESHOLD } from '../../engine/scoring'
import { getHealthTone, type HealthTone } from '../../utils/calculations'

const toneClass: Record<HealthTone, { bar: string; text: string }> = {
  good: { bar: 'bg-defend', text: 'text-defend' },
  warning: { bar: 'bg-warn', text: 'text-warn' },
  critical: { bar: 'bg-threat', text: 'text-threat' },
}

interface Props {
  health: number
  label?: string
  /** Show the 60% pass line. Used during missions. */
  showPassLine?: boolean
}

export function NetworkHealthBar({ health, label = 'Network health', showPassLine = false }: Props) {
  const tone = toneClass[getHealthTone(health)]
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="label">{label}</span>
        <span className={`font-mono text-2xl font-semibold ${tone.text}`} data-testid="health-value">
          {health}%
        </span>
      </div>
      <div className="relative">
        <div
          role="progressbar"
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={health}
          className="h-3 w-full overflow-hidden rounded-full bg-navy-deep ring-1 ring-inset ring-line"
        >
          <motion.div
            className={`h-full rounded-full ${tone.bar}`}
            initial={false}
            animate={{ width: `${health}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        </div>
        {showPassLine && (
          <span
            aria-hidden="true"
            className="absolute -top-1 h-5 w-px bg-mist/70"
            style={{ left: `${PASS_HEALTH_THRESHOLD}%` }}
          />
        )}
      </div>
      {showPassLine && (
        <p className="mt-1.5 text-[11px] text-soft">Stay above the {PASS_HEALTH_THRESHOLD}% line to pass.</p>
      )}
    </div>
  )
}
