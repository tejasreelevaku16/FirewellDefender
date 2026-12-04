import { motion } from 'framer-motion'
import { getHealthTone, type HealthTone } from '../../utils/calculations'

const tone: Record<HealthTone, { stroke: string; text: string; status: string }> = {
  good: { stroke: '#22c55e', text: 'text-defend', status: 'Secure' },
  warning: { stroke: '#f59e0b', text: 'text-warn', status: 'Degraded' },
  critical: { stroke: '#ef4444', text: 'text-threat', status: 'Critical' },
}

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Circular gauge showing the network health left by the most recent mission. */
export function NetworkHealth({ health }: { health: number }) {
  const t = tone[getHealthTone(health)]
  return (
    <section className="panel p-5" aria-label="Network health">
      <div className="flex items-center justify-between">
        <h2 className="label">Network health</h2>
        <span className={`chip border-current/40 ${t.text}`}>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" /> {t.status}
        </span>
      </div>
      <div className="mt-4 flex items-center gap-5">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="#16243d" strokeWidth="10" />
            <motion.circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke={t.stroke}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: CIRCUMFERENCE }}
              animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - health / 100) }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span data-testid="health-value" className={`font-mono text-2xl font-bold ${t.text}`}>
              {health}%
            </span>
          </div>
        </div>
        <p className="text-sm text-soft">
          Final health of your most recent mission. A mission passes when health stays above 60%.
        </p>
      </div>
    </section>
  )
}
