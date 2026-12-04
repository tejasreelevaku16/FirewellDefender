import { motion } from 'framer-motion'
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
          <motion.li
            key={b.id}
            data-earned={has}
            // Newly earned badges pop in. Others render in place.
            initial={isNew ? { opacity: 0, scale: 0.85 } : false}
            animate={isNew ? { opacity: 1, scale: 1 } : undefined}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.5 }}
            className={`flex items-center gap-3 rounded-lg border p-3 transition ${
              has ? 'border-defend/50 bg-defend/10' : 'border-dashed border-line bg-navy-deep/70 opacity-70'
            } ${isNew ? 'ring-2 ring-defend' : ''}`}
          >
            <span
              className={`icon-tile h-10 w-10 ${
                has ? 'border-defend/50 bg-defend/15 text-defend' : 'border-line bg-navy-deep text-soft'
              }`}
            >
              {has ? <Award className="h-5 w-5" aria-hidden="true" /> : <Lock className="h-5 w-5" aria-hidden="true" />}
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-mist">
                {b.name} {isNew && <span className="chip ml-1 border-defend text-defend">New</span>}
              </span>
              <span className="block text-xs text-soft">{has ? 'Earned' : b.description}</span>
            </span>
          </motion.li>
        )
      })}
    </ul>
  )
}
