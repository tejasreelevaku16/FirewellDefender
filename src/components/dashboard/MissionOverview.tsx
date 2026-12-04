import { Link } from 'react-router-dom'
import { CheckCircle2, Lock, Play } from 'lucide-react'
import { MISSIONS } from '../../data/missions'
import { isMissionCompleted, isMissionUnlocked } from '../../engine/missionManager'
import type { GameProgress } from '../../types/game'
import { DifficultyBadge } from '../missions/DifficultyBadge'
import { getMissionIcon } from '../missions/missionIcons'
import { MissionProgress } from '../missions/MissionProgress'

export function MissionOverview({ progress }: { progress: GameProgress }) {
  return (
    <section className="panel p-4 sm:p-5" aria-labelledby="overview-title">
      <h2 id="overview-title" className="text-lg font-semibold">
        Mission progress
      </h2>
      <div className="mt-4">
        <MissionProgress progress={progress} />
      </div>
      <ul className="mt-4 divide-y divide-line/70">
        {MISSIONS.map((m) => {
          const done = isMissionCompleted(progress, m.id)
          const open = isMissionUnlocked(progress, m.id)
          const Icon = getMissionIcon(m.id)
          return (
            <li key={m.id} className="flex items-center justify-between gap-3 py-3 text-sm">
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`icon-tile h-9 w-9 ${
                    open ? 'border-defend/30 bg-defend/10 text-defend' : 'border-line bg-navy-deep text-soft'
                  }`}
                >
                  {open ? <Icon className="h-4 w-4" aria-hidden="true" /> : <Lock className="h-4 w-4" aria-hidden="true" />}
                </span>
                <span className="min-w-0">
                  <span className="block truncate">
                    <span className="font-mono text-soft">{m.id}.</span> {m.title}
                  </span>
                  <span className="mt-0.5 block">
                    <DifficultyBadge level={m.difficulty} />
                  </span>
                </span>
              </span>
              {done ? (
                <span className="inline-flex shrink-0 items-center gap-1 text-defend">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> Completed
                </span>
              ) : open ? (
                <Link to={`/mission/${m.id}`} className="inline-flex shrink-0 items-center gap-1 text-warn hover:underline">
                  <Play className="h-4 w-4" aria-hidden="true" /> Available
                </Link>
              ) : (
                <span className="inline-flex shrink-0 items-center gap-1 text-soft">
                  <Lock className="h-4 w-4" aria-hidden="true" /> Locked
                </span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
