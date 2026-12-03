import { MissionCard, type MissionStatus } from '../components/missions/MissionCard'
import { MissionProgress } from '../components/missions/MissionProgress'
import { MISSIONS } from '../data/missions'
import { isMissionCompleted, isMissionUnlocked } from '../engine/missionManager'
import { useGameProgress } from '../hooks/useGameProgress'

export default function MissionSelection() {
  const { progress } = useGameProgress()

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold">Missions</h1>
        <p className="mt-1 text-sm text-soft">
          Complete each mission to unlock the next. Replaying a completed mission does not award XP again.
        </p>
      </header>
      <div className="panel p-4">
        <MissionProgress progress={progress} />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {MISSIONS.map((m) => {
          const status: MissionStatus = isMissionCompleted(progress, m.id)
            ? 'completed'
            : isMissionUnlocked(progress, m.id)
              ? 'unlocked'
              : 'locked'
          return <MissionCard key={m.id} mission={m} status={status} bestScore={progress.bestScores[m.id]} />
        })}
      </div>
    </div>
  )
}
