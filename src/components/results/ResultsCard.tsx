import { motion, useReducedMotion } from 'framer-motion'
import { CircleCheck, CircleX } from 'lucide-react'
import type { MissionOutcome } from '../../types/game'
import type { Mission } from '../../types/mission'
import { getPerformanceFeedback } from '../../utils/calculations'

interface Props {
  mission: Mission
  outcome: MissionOutcome
}

const RADIUS = 52
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/** Small pieces that drift down once on success. Fixed positions keep rendering predictable. */
const CONFETTI = Array.from({ length: 16 }, (_, i) => ({
  left: 4 + ((i * 37) % 92),
  delay: (i % 6) * 0.12,
  size: 5 + (i % 3) * 2,
  tone: i % 3 === 0 ? 'bg-defend' : i % 3 === 1 ? 'bg-mist' : 'bg-defend/60',
}))

export function ResultsCard({ mission, outcome }: Props) {
  const { success } = outcome
  const reduceMotion = useReducedMotion()
  const color = success ? '#22c55e' : '#ef4444'
  const stats: Array<[string, string]> = [
    ['Final score', String(outcome.score)],
    ['Correct decisions', String(outcome.correct)],
    ['Incorrect decisions', String(outcome.incorrect)],
    ['Final network health', `${outcome.finalHealth}%`],
    ['XP earned', `+${outcome.xpEarned} XP`],
    ['Threats blocked', String(outcome.threatsBlocked ?? 0)],
  ]

  return (
    <motion.section
      aria-label="Mission results"
      className={`panel relative overflow-hidden p-5 sm:p-7 ${success ? 'border-defend/60' : 'border-threat/60'}`}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-1 ${success ? 'bg-defend' : 'bg-threat'}`} />

      {success && !reduceMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {CONFETTI.map((c, i) => (
            <motion.span
              key={i}
              className={`absolute -top-3 rounded-sm ${c.tone}`}
              style={{ left: `${c.left}%`, width: c.size, height: c.size }}
              initial={{ y: 0, opacity: 0, rotate: 0 }}
              animate={{ y: 260, opacity: [0, 0.9, 0], rotate: 180 }}
              transition={{ duration: 2.2, delay: c.delay, ease: 'easeIn' }}
            />
          ))}
        </div>
      )}

      <div className="relative flex flex-col items-center gap-6 sm:flex-row sm:items-center">
        {/* Accuracy ring */}
        <div className="relative h-36 w-36 shrink-0">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
            <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="#16243d" strokeWidth="9" />
            <motion.circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke={color}
              strokeWidth="9"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              initial={{ strokeDashoffset: CIRCUMFERENCE }}
              animate={{ strokeDashoffset: CIRCUMFERENCE * (1 - outcome.accuracy / 100) }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-mono text-3xl font-bold">{outcome.accuracy}%</span>
            <span className="label">Accuracy</span>
          </div>
        </div>

        <div className="min-w-0 text-center sm:text-left">
          <p className="label">
            Mission {mission.id}: {mission.title}
          </p>
          <h1
            className={`mt-1 flex items-center justify-center gap-3 text-2xl font-bold sm:justify-start sm:text-3xl ${
              success ? 'text-defend' : 'text-threat'
            }`}
          >
            {success ? <CircleCheck className="h-8 w-8" aria-hidden="true" /> : <CircleX className="h-8 w-8" aria-hidden="true" />}
            {success ? 'Mission Successful' : 'Mission Failed'}
          </h1>
          <p className="mt-2 text-sm text-soft">
            {success
              ? 'All packets inspected and the network stayed above 60% health.'
              : 'The network finished at 60% health or below. You need more than 60% to pass.'}
          </p>
        </div>
      </div>

      <dl className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value], i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
            className={`rounded-lg border p-3 ${
              label === 'XP earned' && outcome.xpEarned > 0 ? 'border-defend/50 bg-defend/10' : 'border-line bg-navy-deep/70'
            }`}
          >
            <dt className="label">{label}</dt>
            <dd
              className={`mt-1 font-mono text-xl font-semibold ${
                label === 'Final score' ? 'text-2xl sm:text-3xl' : ''
              } ${label === 'XP earned' && outcome.xpEarned > 0 ? 'text-defend' : ''}`}
            >
              {value}
            </dd>
          </motion.div>
        ))}
      </dl>

      {success && outcome.xpEarned === 0 && (
        <p className="relative mt-3 text-sm text-warn">
          You already completed this mission, so no XP was awarded for this replay.
        </p>
      )}

      <div className="relative mt-5 rounded-lg border border-line bg-navy-light/80 p-4">
        <h2 className="label mb-1">Performance summary</h2>
        <p className="text-mist">{getPerformanceFeedback(success, outcome.accuracy, outcome.finalHealth)}</p>
      </div>
    </motion.section>
  )
}
