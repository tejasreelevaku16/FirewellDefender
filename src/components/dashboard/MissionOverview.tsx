import { Link } from 'react-router-dom'
import { CheckCircle2, Lock, Play } from 'lucide-react'
import { MISSIONS } from '../../data/missions'
import { isMissionCompleted, isMissionUnlocked } from '../../engine/missionManager'
import type { GameProgress } from '../../types/game'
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
      <ul className="mt-4 divide-y divide-line">
        {MISSIONS.map((m) => {
          const done = isMissionCompleted(progress, m.id)
          const open = isMissionUnlocked(progress, m.id)
          return (
            <li key={m.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
              <span className="min-w-0 truncate">
                <span className="font-mono text-soft">{m.id}.</span> {m.title}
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
