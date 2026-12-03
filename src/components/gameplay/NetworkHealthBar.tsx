import { motion } from 'framer-motion'
import { getHealthTone, type HealthTone } from '../../utils/calculations'

const toneClass: Record<HealthTone, { bar: string; text: string }> = {
  good: { bar: 'bg-defend', text: 'text-defend' },
  warning: { bar: 'bg-warn', text: 'text-warn' },
  critical: { bar: 'bg-threat', text: 'text-threat' },
}

interface Props {
  health: number
  label?: string
}

export function NetworkHealthBar({ health, label = 'Network health' }: Props) {
  const tone = toneClass[getHealthTone(health)]
  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="label">{label}</span>
        <span className={`font-mono text-lg font-semibold ${tone.text}`} data-testid="health-value">
          {health}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={health}
        className="h-2.5 w-full overflow-hidden rounded-full bg-navy-deep"
      >
        <motion.div
          className={`h-full rounded-full ${tone.bar}`}
          initial={false}
          animate={{ width: `${health}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}
