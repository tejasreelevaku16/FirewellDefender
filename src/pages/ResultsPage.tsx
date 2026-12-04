import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { ArrowRight, Home, RotateCcw, Trophy } from 'lucide-react'
import { BadgeDisplay } from '../components/results/BadgeDisplay'
import { ResultsCard } from '../components/results/ResultsCard'
import { TOTAL_MISSIONS, getMission } from '../data/missions'
import { isGameComplete, isMissionUnlocked } from '../engine/missionManager'
import { useGameProgress } from '../hooks/useGameProgress'

export default function ResultsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { progress, lastResult } = useGameProgress()
  const missionId = Number(id)
  const mission = Number.isInteger(missionId) ? getMission(missionId) : undefined

  if (!mission) return <Navigate to="/missions" replace />
  if (!lastResult || lastResult.missionId !== mission.id) return <Navigate to={`/mission/${mission.id}`} replace />

  const nextMission = getMission(mission.id + 1)
  const nextUnlocked = nextMission !== undefined && isMissionUnlocked(progress, nextMission.id)
  const finishedGame = mission.id === TOTAL_MISSIONS && lastResult.success && isGameComplete(progress)

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <ResultsCard mission={mission} outcome={lastResult} />

      {finishedGame && (
        <div role="status" className="panel flex items-center gap-3 border-defend/60 bg-defend/10 p-4">
          <Trophy className="h-6 w-6 shrink-0 text-defend" aria-hidden="true" />
          <p>
            <strong>Game complete.</strong> All five missions are done and CyberCore is safe. Thank you, Network Defender.
          </p>
        </div>
      )}

      {lastResult.newBadges.length > 0 && (
        <section className="panel p-4 sm:p-5" aria-labelledby="new-badge-title">
          <h2 id="new-badge-title" className="mb-3 text-lg font-semibold">
            Achievement unlocked
          </h2>
          <BadgeDisplay earned={progress.badges} highlight={lastResult.newBadges} />
        </section>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" className="btn-secondary" onClick={() => navigate(`/mission/${mission.id}/play`)}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Retry Mission
        </button>
        <Link to="/" className="btn-secondary">
          <Home className="h-4 w-4" aria-hidden="true" /> Return to Dashboard
        </Link>
        {nextUnlocked && nextMission && (
          <Link to={`/mission/${nextMission.id}`} className="btn-primary sm:ml-auto">
            Next Mission <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        )}
      </div>
    </div>
  )
}
