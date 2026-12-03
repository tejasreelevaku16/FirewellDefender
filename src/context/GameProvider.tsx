import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react'
import { applyMissionResult, createInitialProgress } from '../engine/missionManager'
import type { GameProgress, MissionOutcome, MissionResult } from '../types/game'
import {
  clearSavedData,
  loadLastResult,
  loadProgress,
  loadSoundEnabled,
  saveLastResult,
  saveProgress,
  saveSoundEnabled,
} from '../utils/storage'
import { GameContext, type GameContextValue } from './gameContext'

export function GameProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<GameProgress>(() => loadProgress())
  const [lastResult, setLastResult] = useState<MissionOutcome | null>(() => loadLastResult())
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabled())
  // The ref always holds the latest progress so two quick calls cannot both read stale data.
  const progressRef = useRef(progress)

  const recordResult = useCallback((result: MissionResult): MissionOutcome => {
    const { progress: next, outcome } = applyMissionResult(progressRef.current, result)
    progressRef.current = next
    setProgress(next)
    setLastResult(outcome)
    saveProgress(next)
    saveLastResult(outcome)
    return outcome
  }, [])

  const resetProgress = useCallback(() => {
    const fresh = createInitialProgress()
    progressRef.current = fresh
    clearSavedData()
    setProgress(fresh)
    setLastResult(null)
  }, [])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      saveSoundEnabled(!prev)
      return !prev
    })
  }, [])

  const value = useMemo<GameContextValue>(
    () => ({ progress, lastResult, soundEnabled, recordResult, resetProgress, toggleSound }),
    [progress, lastResult, soundEnabled, recordResult, resetProgress, toggleSound],
  )

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}
