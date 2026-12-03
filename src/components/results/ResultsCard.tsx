import { motion } from 'framer-motion'
import { CircleCheck, CircleX } from 'lucide-react'
import type { MissionOutcome } from '../../types/game'
import type { Mission } from '../../types/mission'
import { getPerformanceFeedback } from '../../utils/calculations'

interface Props {
  mission: Mission
  outcome: MissionOutcome
}

export function ResultsCard({ mission, outcome }: Props) {
  const { success } = outcome
  const stats = [
    ['Final score', String(outcome.score)],
    ['Accuracy', `${outcome.accuracy}%`],
    ['Correct decisions', String(outcome.correct)],
    ['Incorrect decisions', String(outcome.incorrect)],
    ['Final network health', `${outcome.finalHealth}%`],
    ['XP earned', `+${outcome.xpEarned} XP`],
  ]

  return (
    <motion.section
      aria-label="Mission results"
      className={`panel p-5 sm:p-7 ${success ? 'border-defend/60' : 'border-threat/60'}`}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <p className="label">Mission {mission.id}: {mission.title}</p>
      <h1 className={`mt-1 flex items-center gap-3 text-2xl font-bold sm:text-3xl ${success ? 'text-defend' : 'text-threat'}`}>
        {success ? <CircleCheck className="h-8 w-8" aria-hidden="true" /> : <CircleX className="h-8 w-8" aria-hidden="true" />}
        {success ? 'Mission Successful' : 'Mission Failed'}
      </h1>
      <p className="mt-2 text-sm text-soft">
        {success
          ? 'All packets inspected and the network stayed above 60% health.'
          : 'The network finished at 60% health or below. You need more than 60% to pass.'}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {stats.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-line bg-navy-deep p-3">
            <dt className="label">{label}</dt>
            <dd className="mt-1 font-mono text-xl font-semibold">{value}</dd>
          </div>
        ))}
      </dl>

      {success && outcome.xpEarned === 0 && (
        <p className="mt-3 text-sm text-warn">
          You already completed this mission, so no XP was awarded for this replay.
        </p>
      )}

      <p className="mt-5 rounded-lg border border-line bg-navy-light p-4 text-mist">
        {getPerformanceFeedback(success, outcome.accuracy, outcome.finalHealth)}
      </p>
    </motion.section>
  )
}
