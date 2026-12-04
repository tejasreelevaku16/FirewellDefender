import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2, Lock, Play, RotateCcw, Zap } from 'lucide-react'
import type { Mission } from '../../types/mission'
import { DifficultyBadge } from './DifficultyBadge'
import { getMissionIcon } from './missionIcons'

export type MissionStatus = 'locked' | 'unlocked' | 'completed'

interface Props {
  mission: Mission
  status: MissionStatus
  bestScore?: number
  index?: number
}

const frame: Record<MissionStatus, string> = {
  completed: 'border-defend/60 bg-defend/[0.06]',
  unlocked: 'border-defend/30 hover:border-defend/70',
  locked: 'border-dashed border-line opacity-60',
}

export function MissionCard({ mission, status, bestScore, index = 0 }: Props) {
  const locked = status === 'locked'
  const Icon = getMissionIcon(mission.id)
  const maxScore = mission.packetIds.length * 10
  const attempted = bestScore !== undefined
  const pct = attempted ? Math.max(0, Math.min(100, (bestScore / maxScore) * 100)) : 0

  return (
    <motion.article
      aria-label={`Mission ${mission.id}: ${mission.title}`}
      data-status={status}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`panel group relative flex flex-col overflow-hidden p-5 transition duration-200 ${frame[status]} ${
        locked ? '' : 'hover:-translate-y-1 hover:shadow-xl hover:shadow-black/40'
      }`}
    >
      {status === 'completed' && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-0.5 bg-defend" />}

      <div className="flex items-start justify-between gap-3">
        <span
          className={`icon-tile h-12 w-12 ${
            locked
              ? 'border-line bg-navy-deep text-soft'
              : 'border-defend/40 bg-defend/10 text-defend transition group-hover:bg-defend/20'
          }`}
        >
          {locked ? <Lock className="h-5 w-5" aria-hidden="true" /> : <Icon className="h-6 w-6" aria-hidden="true" />}
        </span>
        <div className="flex flex-col items-end gap-1.5">
          <span className="label">Mission {mission.id}</span>
          {status === 'completed' && (
            <span className="chip border-defend/60 bg-defend/10 text-defend">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Completed
            </span>
          )}
          {status === 'unlocked' && (
            <span className="chip border-warn/60 bg-warn/10 text-warn">
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-warn" /> Unlocked
            </span>
          )}
          {locked && (
            <span className="chip border-line text-soft">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Locked
            </span>
          )}
        </div>
      </div>

      <h3 className="mt-4 text-lg font-semibold text-mist">{mission.title}</h3>
      <p className="mt-1 text-sm text-soft">{mission.description}</p>

      <dl className="mt-4 space-y-2.5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-soft">Concept</dt>
          <dd className="text-right">{mission.concept}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-soft">Difficulty</dt>
          <dd>
            <DifficultyBadge level={mission.difficulty} showMeter />
          </dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-soft">Reward</dt>
          <dd className="inline-flex items-center gap-1 font-mono">
            <Zap className="h-3.5 w-3.5 text-defend" aria-hidden="true" /> {mission.rewardXP} XP
          </dd>
        </div>
      </dl>

      <div className="mt-4">
        <div className="mb-1 flex items-center justify-between text-xs text-soft">
          <span>Best score</span>
          <span className="font-mono text-mist">{attempted ? `${bestScore}/${maxScore}` : 'Not attempted'}</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-navy-deep" aria-hidden="true">
          <motion.div
            className={`h-full rounded-full ${status === 'completed' ? 'bg-defend' : 'bg-warn'}`}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.6, delay: 0.2 + index * 0.05 }}
          />
        </div>
      </div>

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
    </motion.article>
  )
}
