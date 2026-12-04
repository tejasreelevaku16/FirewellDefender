import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BookOpen, Gauge, ListChecks, Play, RotateCcw, Target, Trophy, Zap } from 'lucide-react'
import { ConfirmDialog } from '../components/common/ConfirmDialog'
import { MissionOverview } from '../components/dashboard/MissionOverview'
import { NetworkHealth } from '../components/dashboard/NetworkHealth'
import { RecentAchievements } from '../components/dashboard/RecentAchievements'
import { StatCard } from '../components/dashboard/StatCard'
import { DashboardHeader } from '../components/layout/DashboardHeader'
import { IntensityMeter } from '../components/missions/DifficultyBadge'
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
  const nextMission = MISSIONS[nextId - 1]
  const complete = isGameComplete(progress)
  const { stats } = progress
  const accuracy = calculateAccuracy(stats.correctDecisions, stats.correctDecisions + stats.incorrectDecisions)
  const percent = getCompletionPercent(progress)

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
        <StatCard label="Player XP" value={`${progress.totalXP} XP`} hint={`of ${TOTAL_XP_AVAILABLE} available`} icon={Zap} />
        <StatCard
          label="Completed missions"
          value={`${progress.completedMissions.length}/${TOTAL_MISSIONS}`}
          hint="Missions finished"
          icon={Trophy}
        />
        <StatCard label="Current progress" value={`${percent}%`} hint="Game completion" icon={Target} progress={percent} />
        <StatCard
          label="Current difficulty"
          value={complete ? 'All cleared' : nextMission.difficulty}
          hint={complete ? 'Every level completed' : 'Level of your next mission'}
          icon={Gauge}
        />
      </div>

      <section
        className="panel flex flex-col gap-4 border-defend/40 bg-defend/[0.04] p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
        aria-label="Start playing"
      >
        <div className="min-w-0">
          <p className="label inline-flex items-center gap-2">
            Next assignment {!complete && <IntensityMeter level={nextMission.difficulty} />}
          </p>
          <p className="mt-1 text-sm text-soft">
            Start Game opens Mission {nextId}: {nextMission.title}
            {complete ? ' (replay)' : ''}.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <button type="button" className="btn-cta sm:min-w-52" onClick={() => navigate(`/mission/${nextId}`)}>
            <Play className="h-5 w-5" aria-hidden="true" /> Start Game
          </button>
          <Link to="/missions" className="btn-secondary">
            <ListChecks className="h-4 w-4" aria-hidden="true" /> Missions
          </Link>
          <Link to="/how-to-play" className="btn-secondary">
            <BookOpen className="h-4 w-4" aria-hidden="true" /> How to Play
          </Link>
          <button type="button" className="btn-ghost" onClick={() => setConfirmOpen(true)}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset Progress
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <MissionOverview progress={progress} />
        </div>
        <div className="space-y-5">
          <NetworkHealth health={progress.lastNetworkHealth} />
          <RecentAchievements earned={progress.badges} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <section className="panel p-4 sm:p-5 lg:col-span-1" aria-labelledby="badges-title">
          <h2 id="badges-title" className="mb-3 text-lg font-semibold">
            Badges
          </h2>
          <BadgeDisplay earned={progress.badges} />
        </section>
        <section className="panel p-4 sm:p-5 lg:col-span-2 lg:self-start" aria-labelledby="stats-title">
          <h2 id="stats-title" className="mb-3 text-lg font-semibold">
            Player statistics
          </h2>
          <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
            {[
              ['Missions played', stats.missionsAttempted],
              ['Packets inspected', stats.packetsInspected],
              ['Correct decisions', stats.correctDecisions],
              ['Incorrect decisions', stats.incorrectDecisions],
              ['Threats blocked', stats.threatsBlocked],
            ].map(([label, value]) => (
              <div key={label} className="rounded-lg border border-line bg-navy-deep/70 p-3">
                <dt className="label">{label}</dt>
                <dd className="mt-1 font-mono text-xl">{value}</dd>
              </div>
            ))}
            <div className="rounded-lg border border-defend/30 bg-defend/[0.06] p-3">
              <dt className="label">Overall accuracy</dt>
              <dd className="mt-1 font-mono text-xl text-defend">{accuracy}%</dd>
            </div>
          </dl>
        </section>
      </div>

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
