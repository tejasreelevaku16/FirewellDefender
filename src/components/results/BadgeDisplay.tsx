import { Award, Lock } from 'lucide-react'
import { BADGES } from '../../data/badges'

interface Props {
  earned: string[]
  /** Badge ids to emphasize, for example badges just earned. */
  highlight?: string[]
}

export function BadgeDisplay({ earned, highlight = [] }: Props) {
  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1" aria-label="Badges">
      {BADGES.map((b) => {
        const has = earned.includes(b.id)
        const isNew = highlight.includes(b.id)
        return (
          <li
            key={b.id}
            data-earned={has}
            className={`flex items-center gap-3 rounded-lg border p-3 ${
              has ? 'border-defend/50 bg-defend/10' : 'border-line bg-navy-deep opacity-70'
            } ${isNew ? 'ring-2 ring-defend' : ''}`}
          >
            {has ? (
              <Award className="h-5 w-5 shrink-0 text-defend" aria-hidden="true" />
            ) : (
              <Lock className="h-5 w-5 shrink-0 text-soft" aria-hidden="true" />
            )}
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-mist">
                {b.name} {isNew && <span className="chip ml-1 border-defend text-defend">New</span>}
              </span>
              <span className="block text-xs text-soft">{has ? 'Earned' : b.description}</span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}
