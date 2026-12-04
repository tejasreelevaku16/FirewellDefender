import { ArrowLeft, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Mission } from '../../types/mission'
import { DifficultyBadge } from './DifficultyBadge'

interface Props {
  mission: Mission
  onStart: () => void
}

export function MissionBriefing({ mission, onStart }: Props) {
  const facts = [
    ['Packets', String(mission.packetIds.length)],
    ['Difficulty', mission.difficulty],
    ['Reward', `${mission.rewardXP} XP`],
  ]
  return (
    <article className="panel p-5 sm:p-7">
      <p className="label text-defend">Mission briefing · Mission {mission.id}</p>
      <h1 className="mt-1 text-2xl font-bold sm:text-3xl">{mission.title}</h1>

      <dl className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {facts.map(([label, value]) => (
          <div key={label} className="rounded-lg border border-line bg-navy-deep/70 p-3">
            <dt className="label">{label}</dt>
            <dd className="mt-1 font-mono text-sm sm:text-base">
              {label === 'Difficulty' ? <DifficultyBadge level={mission.difficulty} showMeter /> : value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 space-y-5">
        <section>
          <h2 className="label">Story</h2>
          <p className="mt-1 text-mist">{mission.story}</p>
        </section>
        <section>
          <h2 className="label">Objective</h2>
          <p className="mt-1 text-mist">{mission.objective}</p>
        </section>
        <section className="rounded-lg border border-defend/30 bg-defend/5 p-4">
          <h2 className="label text-defend">Security concept: {mission.concept}</h2>
          <p className="mt-1 text-sm text-mist">{mission.conceptSummary}</p>
        </section>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        <Link to="/missions" className="btn-ghost">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to missions
        </Link>
        <button type="button" className="btn-primary sm:min-w-48" onClick={onStart}>
          <Play className="h-4 w-4" aria-hidden="true" /> Start Mission
        </button>
      </div>
    </article>
  )
}
