import { getBadgeForMission } from '../data/badges'
import { MISSIONS, TOTAL_MISSIONS, getMission } from '../data/missions'
import type { GameProgress, MissionOutcome, MissionResult } from '../types/game'
import { clampHealth } from './scoring'

export function createInitialProgress(): GameProgress {
  return {
    totalXP: 0,
    completedMissions: [],
    unlockedMissions: [1],
    badges: [],
    bestScores: {},
    stats: {
      missionsAttempted: 0,
      packetsInspected: 0,
      correctDecisions: 0,
      incorrectDecisions: 0,
      threatsBlocked: 0,
    },
    lastNetworkHealth: 100,
  }
}

export function isMissionUnlocked(progress: GameProgress, missionId: number): boolean {
  return progress.unlockedMissions.includes(missionId)
}

export function isMissionCompleted(progress: GameProgress, missionId: number): boolean {
  return progress.completedMissions.includes(missionId)
}

export function isGameComplete(progress: GameProgress): boolean {
  return MISSIONS.every((m) => isMissionCompleted(progress, m.id))
}

/** The first unlocked mission that is not completed yet. Falls back to Mission 1 for a replay. */
export function getNextMissionId(progress: GameProgress): number {
  const next = MISSIONS.find((m) => isMissionUnlocked(progress, m.id) && !isMissionCompleted(progress, m.id))
  return next ? next.id : 1
}

export function getCompletionPercent(progress: GameProgress): number {
  return Math.round((progress.completedMissions.length / TOTAL_MISSIONS) * 100)
}

/**
 * Applies a finished mission to the saved progress. XP, badge and unlock are granted only on
 * the first successful completion, so replays and repeated calls never award XP twice.
 */
export function applyMissionResult(
  progress: GameProgress,
  result: MissionResult,
): { progress: GameProgress; outcome: MissionOutcome } {
  const mission = getMission(result.missionId)
  if (!mission) throw new Error(`Unknown mission: ${result.missionId}`)

  const alreadyCompleted = isMissionCompleted(progress, mission.id)
  const firstCompletion = result.success && !alreadyCompleted
  const xpEarned = firstCompletion ? mission.rewardXP : 0

  const completedMissions = firstCompletion
    ? [...progress.completedMissions, mission.id].sort((a, b) => a - b)
    : progress.completedMissions

  const unlockedMissions = [...progress.unlockedMissions]
  if (result.success && mission.id < TOTAL_MISSIONS && !unlockedMissions.includes(mission.id + 1)) {
    unlockedMissions.push(mission.id + 1)
    unlockedMissions.sort((a, b) => a - b)
  }

  const badge = getBadgeForMission(mission.id)
  const newBadges = firstCompletion && badge && !progress.badges.includes(badge.id) ? [badge.id] : []

  const previousBest = progress.bestScores[mission.id]
  const bestScores = {
    ...progress.bestScores,
    [mission.id]: previousBest === undefined ? result.score : Math.max(previousBest, result.score),
  }

  const next: GameProgress = {
    totalXP: progress.totalXP + xpEarned,
    completedMissions,
    unlockedMissions,
    badges: [...progress.badges, ...newBadges],
    bestScores,
    stats: {
      missionsAttempted: progress.stats.missionsAttempted + 1,
      packetsInspected: progress.stats.packetsInspected + result.total,
      correctDecisions: progress.stats.correctDecisions + result.correct,
      incorrectDecisions: progress.stats.incorrectDecisions + result.incorrect,
      threatsBlocked: progress.stats.threatsBlocked + result.threatsBlocked,
    },
    lastNetworkHealth: clampHealth(result.finalHealth),
  }

  return { progress: next, outcome: { ...result, xpEarned, newBadges, firstCompletion } }
}
