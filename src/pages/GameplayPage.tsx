import { useEffect, useRef } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { X } from 'lucide-react'
import { DecisionButtons } from '../components/gameplay/DecisionButtons'
import { FeedbackPanel } from '../components/gameplay/FeedbackPanel'
import { NetworkHealthBar } from '../components/gameplay/NetworkHealthBar'
import { DifficultyBadge } from '../components/missions/DifficultyBadge'
import { PacketCard } from '../components/gameplay/PacketCard'
import { PacketProgress } from '../components/gameplay/PacketProgress'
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
      <header className="panel p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="label flex flex-wrap items-center gap-2">
              Mission {mission.id} <DifficultyBadge level={mission.difficulty} showMeter />
            </p>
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
          <PacketProgress total={total} answers={session.answers} currentIndex={session.currentIndex} />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <aside className="panel space-y-4 p-4 lg:order-last lg:self-start" aria-label="Mission status">
          <NetworkHealthBar health={session.health} showPassLine />
          <ScorePanel score={session.score} correct={session.correctCount} incorrect={session.incorrectCount} />
          <p className="hidden text-xs text-soft lg:block">
            Read the threat information, then allow legitimate traffic and block malicious traffic.
          </p>
        </aside>

        <div className="space-y-4 lg:col-span-2">
          <PacketCard key={`packet-${packet.id}`} packet={packet} decision={answer?.decision} outcome={answer?.outcome} />
          {answer ? (
            <FeedbackPanel key={`feedback-${packet.id}`} packet={packet} answer={answer} isLast={game.isLast} onNext={game.next} />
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
