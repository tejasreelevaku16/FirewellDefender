import { DIFFICULTY_TIERS } from '../../data/difficultyTiers'
import type { Difficulty } from '../../types/mission'

/** Four small bars that fill according to threat intensity. */
export function IntensityMeter({ level }: { level: Difficulty }) {
  const tier = DIFFICULTY_TIERS[level]
  return (
    <span
      role="img"
      aria-label={`Threat intensity ${tier.intensity} of 4: ${tier.intensityLabel}`}
      className="inline-flex items-end gap-0.5"
    >
      {[1, 2, 3, 4].map((n) => (
        <span
          key={n}
          aria-hidden="true"
          className={`w-1 rounded-sm ${n <= tier.intensity ? tier.bar : 'bg-line'}`}
          style={{ height: 4 + n * 3 }}
        />
      ))}
    </span>
  )
}

export function DifficultyBadge({ level, showMeter = false }: { level: Difficulty; showMeter?: boolean }) {
  const tier = DIFFICULTY_TIERS[level]
  return (
    <span className={`chip ${tier.border} ${tier.bg} ${tier.text}`}>
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${tier.bar}`} />
      {level}
      {showMeter && <IntensityMeter level={level} />}
    </span>
  )
}
