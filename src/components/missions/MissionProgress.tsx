import { Check } from 'lucide-react'
import { MISSIONS } from '../../data/missions'
import { isMissionCompleted, isMissionUnlocked } from '../../engine/missionManager'
import type { GameProgress } from '../../types/game'

/** Five-step indicator showing completed, available and locked missions. */
export function MissionProgress({ progress }: { progress: GameProgress }) {
  return (
    <ol className="flex items-center gap-2" aria-label="Mission progress">
      {MISSIONS.map((m) => {
        const done = isMissionCompleted(progress, m.id)
        const open = isMissionUnlocked(progress, m.id)
        const state = done ? 'completed' : open ? 'available' : 'locked'
        return (
          <li key={m.id} className="flex flex-1 flex-col items-center gap-1">
            <span
              aria-label={`Mission ${m.id} ${state}`}
              className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold ${
                done
                  ? 'border-defend bg-defend text-ink'
                  : open
                    ? 'border-defend text-defend'
                    : 'border-line text-soft'
              }`}
            >
              {done ? <Check className="h-4 w-4" aria-hidden="true" /> : m.id}
            </span>
            <span className={`h-1 w-full rounded ${done ? 'bg-defend' : 'bg-line'}`} />
          </li>
        )
      })}
    </ol>
  )
}
