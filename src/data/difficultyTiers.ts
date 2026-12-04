import { Plug, Radar, Shield, Siren, type LucideIcon } from 'lucide-react'
import type { Difficulty } from '../types/mission'

/**
 * Presentation data for the difficulty labels that already exist on missions.
 * This is display-only. It does not change which missions exist or when they unlock.
 */
export interface DifficultyTier {
  level: Difficulty
  blurb: string
  /** Threat intensity from 1 (low) to 4 (high), shown as a meter. */
  intensity: 1 | 2 | 3 | 4
  intensityLabel: string
  icon: LucideIcon
  text: string
  border: string
  bg: string
  bar: string
}

export const DIFFICULTY_ORDER: Difficulty[] = ['Beginner', 'Easy', 'Intermediate', 'Advanced Beginner']

export const DIFFICULTY_TIERS: Record<Difficulty, DifficultyTier> = {
  Beginner: {
    level: 'Beginner',
    blurb: 'Tell trusted connections from unauthorized ones.',
    intensity: 1,
    intensityLabel: 'Low',
    icon: Shield,
    text: 'text-defend',
    border: 'border-defend/50',
    bg: 'bg-defend/10',
    bar: 'bg-defend',
  },
  Easy: {
    level: 'Easy',
    blurb: 'Match each service to its port and approval.',
    intensity: 2,
    intensityLabel: 'Guarded',
    icon: Plug,
    text: 'text-cyan-400',
    border: 'border-cyan-400/50',
    bg: 'bg-cyan-400/10',
    bar: 'bg-cyan-400',
  },
  Intermediate: {
    level: 'Intermediate',
    blurb: 'Read protocols and attack patterns together.',
    intensity: 3,
    intensityLabel: 'Elevated',
    icon: Radar,
    text: 'text-warn',
    border: 'border-warn/50',
    bg: 'bg-warn/10',
    bar: 'bg-warn',
  },
  'Advanced Beginner': {
    level: 'Advanced Beginner',
    blurb: 'Defend the whole network against a coordinated attack.',
    intensity: 4,
    intensityLabel: 'High',
    icon: Siren,
    text: 'text-threat',
    border: 'border-threat/50',
    bg: 'bg-threat/10',
    bar: 'bg-threat',
  },
}
