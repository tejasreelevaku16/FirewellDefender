import { useEffect, useRef } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { X } from 'lucide-react'
import { DecisionButtons } from '../components/gameplay/DecisionButtons'
import { FeedbackPanel } from '../components/gameplay/FeedbackPanel'
import { NetworkHealthBar } from '../components/gameplay/NetworkHealthBar'
import { PacketCard } from '../components/gameplay/PacketCard'
import { ScorePanel } from '../components/gameplay/ScorePanel'
import { getMission } from '../data/missions'
import { isMissionUnlocked } from '../engine/missionManager'
import { useGameProgress } from '../hooks/useGameProgress'
import { useMissionGame } from '../hooks/useMissionGame'
import type { Mission } from '../types/mission'
import { playSound } from '../utils/sound'

export default function GameplayPage() {
  const { id } = useParams()
  const { progress } = useGameProgress()
  const missionId = Number(id)
  const mission = Number.isInteger(missionId) ? getMission(missionId) : undefined

  if (!mission || !isMissionUnlocked(progress, mission.id)) return <Navigate to="/missions" replace />
  // The key makes every visit start a fresh mission run.
  return <Gameplay key={mission.id} mission={mission} />
}

function Gameplay({ mission }: { mission: Mission }) {
  const navigate = useNavigate()
  const { recordResult, soundEnabled } = useGameProgress()
  const game = useMissionGame(mission)
  const { session, packet, answer } = game
  const submittedRef = useRef(false)
  const total = session.packets.length

  // When the last packet's feedback is dismissed the session finishes. Save once, then show results.
  useEffect(() => {
    if (!game.isFinished || submittedRef.current) return
    submittedRef.current = true
    const outcome = recordResult(game.getResult())
    if (soundEnabled) playSound(outcome.success ? 'success' : 'failure')
    navigate(`/mission/${mission.id}/results`, { replace: true })
  }, [game, recordResult, navigate, mission.id, soundEnabled])

  const handleDecide = (decision: Parameters<typeof game.decide>[0]) => {
    if (answer) return
    const correct = decision === packet.correctDecision
    if (soundEnabled) playSound(correct ? 'correct' : 'incorrect')
    game.decide(decision)
  }

  const shown = Math.min(session.currentIndex + 1, total)

  return (
    <div className="space-y-4">
      <header className="panel p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="label">Mission {mission.id}</p>
            <h1 className="truncate text-xl font-bold sm:text-2xl">{mission.title}</h1>
          </div>
          <Link to="/missions" className="btn-ghost shrink-0" aria-label="Abort mission and return to missions">
            <X className="h-4 w-4" aria-hidden="true" /> Abort
          </Link>
        </div>
        <div className="mt-3 flex items-center gap-3">
          <span className="font-mono text-sm" data-testid="packet-progress" aria-label={`Packet ${shown} of ${total}`}>
            {shown}/{total}
          </span>
          <div
            role="progressbar"
            aria-label="Mission progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={session.answers.length}
            className="h-2 flex-1 overflow-hidden rounded-full bg-navy-deep"
          >
            <div
              className="h-full rounded-full bg-defend transition-all duration-300"
              style={{ width: `${(session.answers.length / total) * 100}%` }}
            />
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <aside className="panel space-y-4 p-4 lg:order-last" aria-label="Mission status">
          <NetworkHealthBar health={session.health} />
          <ScorePanel score={session.score} correct={session.correctCount} incorrect={session.incorrectCount} />
          <p className="hidden text-xs text-soft lg:block">
            Allow legitimate traffic, block malicious traffic. Health must stay above 60% to pass.
          </p>
        </aside>

        <div className="space-y-4 lg:col-span-2">
          <PacketCard packet={packet} decision={answer?.decision} />
          {answer ? (
            <FeedbackPanel key={packet.id} packet={packet} answer={answer} isLast={game.isLast} onNext={game.next} />
          ) : (
            <div>
              <p className="mb-2 text-sm text-soft">Decide: should this packet enter the network?</p>
              <DecisionButtons onDecide={handleDecide} disabled={false} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
