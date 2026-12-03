import { createContext } from 'react'
import type { GameProgress, MissionOutcome, MissionResult } from '../types/game'

export interface GameContextValue {
  progress: GameProgress
  lastResult: MissionOutcome | null
  soundEnabled: boolean
  /** Applies a finished mission, saves it and returns the outcome (with XP and badges). */
  recordResult: (result: MissionResult) => MissionOutcome
  resetProgress: () => void
  toggleSound: () => void
}

export const GameContext = createContext<GameContextValue | null>(null)
