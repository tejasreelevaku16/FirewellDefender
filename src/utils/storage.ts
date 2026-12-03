import { BADGES } from '../data/badges'
import { TOTAL_MISSIONS } from '../data/missions'
import { createInitialProgress } from '../engine/missionManager'
import { clampHealth } from '../engine/scoring'
import type { GameProgress, MissionOutcome } from '../types/game'

export const PROGRESS_KEY = 'firewall-defender:progress:v1'
export const LAST_RESULT_KEY = 'firewall-defender:last-result:v1'
export const SOUND_KEY = 'firewall-defender:sound:v1'

function getStorage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null
  } catch {
    return null
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function nonNegativeNumber(value: unknown, fallback = 0): number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0 ? value : fallback
}

function validMissionIds(value: unknown): number[] {
  if (!Array.isArray(value)) return []
  const ids = value.filter(
    (v): v is number => Number.isInteger(v) && (v as number) >= 1 && (v as number) <= TOTAL_MISSIONS,
  )
  return [...new Set(ids)].sort((a, b) => a - b)
}

/** Turns untrusted saved data into a valid GameProgress. Anything invalid falls back to defaults. */
export function sanitizeProgress(raw: unknown): GameProgress {
  const base = createInitialProgress()
  if (!isRecord(raw)) return base

  const completed = validMissionIds(raw.completedMissions)
  const unlocked = new Set<number>([1, ...validMissionIds(raw.unlockedMissions)])
  for (const id of completed) {
    unlocked.add(id)
    if (id < TOTAL_MISSIONS) unlocked.add(id + 1)
  }

  const knownBadges = new Set(BADGES.map((b) => b.id))
  const badges = Array.isArray(raw.badges)
    ? [...new Set(raw.badges.filter((b): b is string => typeof b === 'string' && knownBadges.has(b)))]
    : []

  const bestScores: Record<number, number> = {}
  if (isRecord(raw.bestScores)) {
    for (const [key, value] of Object.entries(raw.bestScores)) {
      const id = Number(key)
      if (Number.isInteger(id) && id >= 1 && id <= TOTAL_MISSIONS && typeof value === 'number' && Number.isFinite(value)) {
        bestScores[id] = value
      }
    }
  }

  const stats = isRecord(raw.stats) ? raw.stats : {}

  return {
    totalXP: nonNegativeNumber(raw.totalXP),
    completedMissions: completed,
    unlockedMissions: [...unlocked].sort((a, b) => a - b),
    badges,
    bestScores,
    stats: {
      missionsAttempted: nonNegativeNumber(stats.missionsAttempted),
      packetsInspected: nonNegativeNumber(stats.packetsInspected),
      correctDecisions: nonNegativeNumber(stats.correctDecisions),
      incorrectDecisions: nonNegativeNumber(stats.incorrectDecisions),
      threatsBlocked: nonNegativeNumber(stats.threatsBlocked),
    },
    lastNetworkHealth: clampHealth(nonNegativeNumber(raw.lastNetworkHealth, 100)),
  }
}

export function loadProgress(): GameProgress {
  const storage = getStorage()
  if (!storage) return createInitialProgress()
  try {
    const text = storage.getItem(PROGRESS_KEY)
    return text ? sanitizeProgress(JSON.parse(text)) : createInitialProgress()
  } catch {
    return createInitialProgress()
  }
}

export function saveProgress(progress: GameProgress): void {
  try {
    getStorage()?.setItem(PROGRESS_KEY, JSON.stringify(progress))
  } catch {
    // Storage may be full or blocked. The game keeps working for this session.
  }
}

export function clearSavedData(): void {
  try {
    const storage = getStorage()
    storage?.removeItem(PROGRESS_KEY)
    storage?.removeItem(LAST_RESULT_KEY)
  } catch {
    // ignore
  }
}

export function loadLastResult(): MissionOutcome | null {
  try {
    const text = getStorage()?.getItem(LAST_RESULT_KEY)
    if (!text) return null
    const data: unknown = JSON.parse(text)
    if (
      isRecord(data) &&
      Number.isInteger(data.missionId) &&
      typeof data.success === 'boolean' &&
      typeof data.score === 'number' &&
      typeof data.accuracy === 'number' &&
      typeof data.correct === 'number' &&
      typeof data.incorrect === 'number' &&
      typeof data.total === 'number' &&
      typeof data.finalHealth === 'number' &&
      typeof data.xpEarned === 'number' &&
      Array.isArray(data.newBadges)
    ) {
      return data as unknown as MissionOutcome
    }
  } catch {
    // fall through
  }
  return null
}

export function saveLastResult(outcome: MissionOutcome): void {
  try {
    getStorage()?.setItem(LAST_RESULT_KEY, JSON.stringify(outcome))
  } catch {
    // ignore
  }
}

export function loadSoundEnabled(): boolean {
  try {
    return getStorage()?.getItem(SOUND_KEY) === 'on'
  } catch {
    return false
  }
}

export function saveSoundEnabled(enabled: boolean): void {
  try {
    getStorage()?.setItem(SOUND_KEY, enabled ? 'on' : 'off')
  } catch {
    // ignore
  }
}
