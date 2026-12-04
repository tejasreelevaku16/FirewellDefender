import { Lock } from 'lucide-react'
import { DIFFICULTY_ORDER, DIFFICULTY_TIERS } from '../../data/difficultyTiers'
import { MISSIONS, getMission } from '../../data/missions'
import { getNextMissionId, isGameComplete, isMissionCompleted, isMissionUnlocked } from '../../engine/missionManager'
import type { GameProgress } from '../../types/game'
import { IntensityMeter } from './DifficultyBadge'

type TierState = 'cleared' | 'current' | 'available' | 'locked'

const stateLabel: Record<TierState, string> = {
  cleared: 'Cleared',
  current: 'Current',
  available: 'Available',
  locked: 'Locked',
}

/** Overview of the four difficulty levels, derived from the existing mission data and progress. */
export function DifficultyTiers({ progress }: { progress: GameProgress }) {
  const currentLevel = isGameComplete(progress) ? null : getMission(getNextMissionId(progress))?.difficulty

  return (
    <section aria-labelledby="tiers-title">
      <h2 id="tiers-title" className="label mb-2">
        Difficulty levels
      </h2>
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {DIFFICULTY_ORDER.map((level) => {
          const tier = DIFFICULTY_TIERS[level]
          const Icon = tier.icon
          const missions = MISSIONS.filter((m) => m.difficulty === level)
          const done = missions.filter((m) => isMissionCompleted(progress, m.id)).length
          const unlocked = missions.filter((m) => isMissionUnlocked(progress, m.id)).length
          const state: TierState =
            done === missions.length ? 'cleared' : level === currentLevel ? 'current' : unlocked > 0 ? 'available' : 'locked'
          const locked = state === 'locked'

          return (
            <li
              key={level}
              data-state={state}
              className={`panel relative overflow-hidden p-4 transition ${
                state === 'current' ? `${tier.border} ${tier.bg}` : ''
              } ${locked ? 'opacity-60' : 'hover:-translate-y-0.5'}`}
            >
              <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-0.5 ${locked ? 'bg-line' : tier.bar}`} />
              <div className="flex items-start justify-between gap-2">
                <span className={`icon-tile h-10 w-10 ${tier.border} ${tier.bg} ${tier.text}`}>
                  {locked ? <Lock className="h-5 w-5" aria-hidden="true" /> : <Icon className="h-5 w-5" aria-hidden="true" />}
                </span>
                <span className={`chip ${state === 'current' ? `${tier.border} ${tier.text}` : 'border-line text-soft'}`}>
                  {stateLabel[state]}
                </span>
              </div>
              <h3 className={`mt-3 font-semibold ${tier.text}`}>{level}</h3>
              <p className="mt-1 min-h-10 text-sm text-soft">{tier.blurb}</p>
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-2 text-soft">
                  <IntensityMeter level={level} /> {tier.intensityLabel} threat
                </span>
                <span className="font-mono text-mist">
                  {missions.length} {missions.length === 1 ? 'mission' : 'missions'}
                </span>
              </div>
              <p className="mt-1 text-xs text-soft">
                {done} of {missions.length} cleared
              </p>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
