import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, ListChecks, Play, RotateCcw, Target, Trophy, Zap } from 'lucide-react'
import { ConfirmDialog } from '../components/common/ConfirmDialog'
import { NetworkHealth } from '../components/dashboard/NetworkHealth'
import { MissionOverview } from '../components/dashboard/MissionOverview'
import { StatCard } from '../components/dashboard/StatCard'
import { DashboardHeader } from '../components/layout/DashboardHeader'
import { BadgeDisplay } from '../components/results/BadgeDisplay'
import { MISSIONS, TOTAL_MISSIONS, TOTAL_XP_AVAILABLE } from '../data/missions'
import { getCompletionPercent, getNextMissionId, isGameComplete } from '../engine/missionManager'
import { useGameProgress } from '../hooks/useGameProgress'
import { calculateAccuracy } from '../utils/calculations'

export default function Dashboard() {
  const { progress, resetProgress } = useGameProgress()
  const navigate = useNavigate()
  const [confirmOpen, setConfirmOpen] = useState(false)

  const nextId = getNextMissionId(progress)
  const complete = isGameComplete(progress)
  const { stats } = progress
  const accuracy = calculateAccuracy(stats.correctDecisions, stats.correctDecisions + stats.incorrectDecisions)

  return (
    <div className="space-y-5">
      <DashboardHeader />

      {complete && (
        <div role="status" className="panel flex items-center gap-3 border-defend/50 bg-defend/10 p-4">
          <Trophy className="h-6 w-6 shrink-0 text-defend" aria-hidden="true" />
          <p className="text-sm">
            <strong>Game complete.</strong> You saved CyberCore. Replay any mission to improve your best score.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <NetworkHealth health={progress.lastNetworkHealth} />
        <StatCard label="Player XP" value={`${progress.totalXP} XP`} hint={`of ${TOTAL_XP_AVAILABLE} available`} icon={Zap} />
        <StatCard
          label="Completed missions"
          value={`${progress.completedMissions.length}/${TOTAL_MISSIONS}`}
          hint="Missions finished"
          icon={Trophy}
        />
        <StatCard label="Current progress" value={`${getCompletionPercent(progress)}%`} hint="Game completion" icon={Target} />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <button type="button" className="btn-primary sm:min-w-44" onClick={() => navigate(`/mission/${nextId}`)}>
          <Play className="h-4 w-4" aria-hidden="true" /> Start Game
        </button>
        <Link to="/missions" className="btn-secondary">
          <ListChecks className="h-4 w-4" aria-hidden="true" /> Missions
        </Link>
        <Link to="/how-to-play" className="btn-secondary">
          <BookOpen className="h-4 w-4" aria-hidden="true" /> How to Play
        </Link>
        <button type="button" className="btn-ghost sm:ml-auto" onClick={() => setConfirmOpen(true)}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset Progress
        </button>
      </div>
      <p className="-mt-2 text-xs text-soft">
        Start Game opens Mission {nextId}: {MISSIONS[nextId - 1].title}
        {complete ? ' (replay)' : ''}.
      </p>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MissionOverview progress={progress} />
        </div>
        <section className="panel p-4 sm:p-5" aria-labelledby="badges-title">
          <h2 id="badges-title" className="mb-3 text-lg font-semibold">
            Badges
          </h2>
          <BadgeDisplay earned={progress.badges} />
        </section>
      </div>

      <section className="panel p-4 sm:p-5" aria-labelledby="stats-title">
        <h2 id="stats-title" className="mb-3 text-lg font-semibold">
          Player statistics
        </h2>
        <dl className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-5">
          {[
            ['Missions played', stats.missionsAttempted],
            ['Packets inspected', stats.packetsInspected],
            ['Correct decisions', stats.correctDecisions],
            ['Incorrect decisions', stats.incorrectDecisions],
            ['Threats blocked', stats.threatsBlocked],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="label">{label}</dt>
              <dd className="mt-1 font-mono text-lg">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-soft">Overall accuracy: {accuracy}%</p>
      </section>

      <ConfirmDialog
        open={confirmOpen}
        title="Reset all progress?"
        message="This permanently deletes your XP, completed missions, badges, best scores and statistics. This cannot be undone."
        confirmLabel="Yes, reset progress"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          resetProgress()
          setConfirmOpen(false)
        }}
      />
    </div>
  )
}
