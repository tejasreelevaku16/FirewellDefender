import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { getBadge } from '../../data/badges'

/** The three most recently earned badges, newest first. */
export function RecentAchievements({ earned }: { earned: string[] }) {
  const recent = earned
    .slice(-3)
    .reverse()
    .map((id) => getBadge(id))
    .filter((b) => b !== undefined)

  return (
    <section className="panel p-5" aria-labelledby="recent-title">
      <h2 id="recent-title" className="label">
        Recent achievements
      </h2>
      {recent.length === 0 ? (
        <p className="mt-3 text-sm text-soft">No achievements yet. Complete your first mission to earn a badge.</p>
      ) : (
        <ul className="mt-3 space-y-2">
          {recent.map((b, i) => (
            <motion.li
              key={b.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 rounded-lg border border-defend/30 bg-defend/[0.07] p-3"
            >
              <span className="icon-tile h-9 w-9 border-defend/40 bg-defend/10 text-defend">
                <Award className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-mist">{b.name}</span>
                <span className="block text-xs text-soft">{b.description}</span>
              </span>
            </motion.li>
          ))}
        </ul>
      )}
    </section>
  )
}
