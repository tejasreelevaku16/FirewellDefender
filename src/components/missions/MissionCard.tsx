import { Link } from 'react-router-dom'
import { CheckCircle2, Lock, Play, RotateCcw, Zap } from 'lucide-react'
import type { Mission } from '../../types/mission'

export type MissionStatus = 'locked' | 'unlocked' | 'completed'

interface Props {
  mission: Mission
  status: MissionStatus
  bestScore?: number
}

const difficultyTone: Record<Mission['difficulty'], string> = {
  Beginner: 'border-defend/50 text-defend',
  Easy: 'border-defend/50 text-defend',
  Intermediate: 'border-warn/60 text-warn',
  'Advanced Beginner': 'border-threat/60 text-threat',
}

export function MissionCard({ mission, status, bestScore }: Props) {
  const locked = status === 'locked'
  return (
    <article
      aria-label={`Mission ${mission.id}: ${mission.title}`}
      data-status={status}
      className={`panel flex flex-col p-5 transition ${
        locked ? 'opacity-60' : 'hover:-translate-y-0.5 hover:border-defend/50'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="label">Mission {mission.id}</span>
        {status === 'completed' && (
          <span className="chip border-defend/60 text-defend">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Completed
          </span>
        )}
        {status === 'unlocked' && <span className="chip border-warn/60 text-warn">Unlocked</span>}
        {locked && (
          <span className="chip border-line text-soft">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Locked
          </span>
        )}
      </div>

      <h3 className="mt-2 text-lg font-semibold text-mist">{mission.title}</h3>
      <p className="mt-1 text-sm text-soft">{mission.description}</p>

      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-soft">Concept</dt>
          <dd className="text-right">{mission.concept}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-soft">Difficulty</dt>
          <dd>
            <span className={`chip ${difficultyTone[mission.difficulty]}`}>{mission.difficulty}</span>
          </dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-soft">Reward</dt>
          <dd className="inline-flex items-center gap-1 font-mono">
            <Zap className="h-3.5 w-3.5 text-defend" aria-hidden="true" /> {mission.rewardXP} XP
          </dd>
        </div>
        {bestScore !== undefined && (
          <div className="flex justify-between gap-3">
            <dt className="text-soft">Best score</dt>
            <dd className="font-mono">{bestScore}</dd>
          </div>
        )}
      </dl>

      <div className="mt-5 flex-1" />
      {locked ? (
        <button type="button" disabled className="btn-secondary w-full" aria-label={`Mission ${mission.id} is locked`}>
          <Lock className="h-4 w-4" aria-hidden="true" /> Complete Mission {mission.id - 1} to unlock
        </button>
      ) : (
        <Link to={`/mission/${mission.id}`} className={`${status === 'completed' ? 'btn-secondary' : 'btn-primary'} w-full`}>
          {status === 'completed' ? (
            <>
              <RotateCcw className="h-4 w-4" aria-hidden="true" /> Replay Mission {mission.id}
            </>
          ) : (
            <>
              <Play className="h-4 w-4" aria-hidden="true" /> Open Mission {mission.id}
            </>
          )}
        </Link>
      )}
    </article>
  )
}
