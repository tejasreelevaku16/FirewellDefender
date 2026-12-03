import { describe, expect, it } from 'vitest'
import { MISSIONS } from '../data/missions'
import type { MissionResult } from '../types/game'
import {
  applyMissionResult,
  createInitialProgress,
  getNextMissionId,
  isGameComplete,
  isMissionUnlocked,
} from './missionManager'

function result(missionId: number, success: boolean, score = 100): MissionResult {
  return {
    missionId, success, score, accuracy: success ? 100 : 40, correct: success ? 10 : 4,
    incorrect: success ? 0 : 6, total: 10, finalHealth: success ? 100 : 30, threatsBlocked: 3,
  }
}

describe('initial progress', () => {
  it('unlocks only Mission 1', () => {
    const p = createInitialProgress()
    expect(MISSIONS.map((m) => isMissionUnlocked(p, m.id))).toEqual([true, false, false, false, false])
    expect(p.totalXP).toBe(0)
  })
})

describe('mission unlocking', () => {
  it.each([1, 2, 3, 4])('completing Mission %i unlocks Mission %i+1', (id) => {
    let p = createInitialProgress()
    for (let i = 1; i <= id; i++) p = applyMissionResult(p, result(i, true)).progress
    expect(isMissionUnlocked(p, id + 1)).toBe(true)
    if (id + 2 <= 5) expect(isMissionUnlocked(p, id + 2)).toBe(false)
  })

  it('completing Mission 5 completes the game', () => {
    let p = createInitialProgress()
    for (let i = 1; i <= 5; i++) p = applyMissionResult(p, result(i, true)).progress
    expect(isGameComplete(p)).toBe(true)
    expect(p.badges).toHaveLength(5)
    expect(p.totalXP).toBe(100 + 150 + 200 + 250 + 300)
  })

  it('does not unlock the next mission after a failure', () => {
    const { progress, outcome } = applyMissionResult(createInitialProgress(), result(1, false))
    expect(isMissionUnlocked(progress, 2)).toBe(false)
    expect(progress.completedMissions).toEqual([])
    expect(outcome.xpEarned).toBe(0)
    expect(progress.badges).toEqual([])
  })
})

describe('rewards', () => {
  it('awards XP and the badge on first completion', () => {
    const { progress, outcome } = applyMissionResult(createInitialProgress(), result(1, true))
    expect(progress.totalXP).toBe(100)
    expect(progress.badges).toEqual(['first-defender'])
    expect(outcome).toMatchObject({ xpEarned: 100, firstCompletion: true, newBadges: ['first-defender'] })
  })

  it('does not award duplicate XP or badges when a mission is replayed', () => {
    const first = applyMissionResult(createInitialProgress(), result(1, true)).progress
    const replay = applyMissionResult(first, result(1, true, 120))
    expect(replay.progress.totalXP).toBe(100)
    expect(replay.progress.badges).toEqual(['first-defender'])
    expect(replay.outcome.xpEarned).toBe(0)
    expect(replay.progress.completedMissions).toEqual([1])
  })

  it('keeps the best score and counts every attempt in the statistics', () => {
    let p = applyMissionResult(createInitialProgress(), result(1, true, 100)).progress
    p = applyMissionResult(p, result(1, false, 20)).progress
    expect(p.bestScores[1]).toBe(100)
    p = applyMissionResult(p, result(1, true, 110)).progress
    expect(p.bestScores[1]).toBe(110)
    expect(p.stats.missionsAttempted).toBe(3)
    expect(p.stats.packetsInspected).toBe(30)
    expect(p.completedMissions).toEqual([1])
  })

  it('a failed replay of a completed mission keeps progress intact', () => {
    const done = applyMissionResult(createInitialProgress(), result(1, true)).progress
    const after = applyMissionResult(done, result(1, false)).progress
    expect(after.completedMissions).toEqual([1])
    expect(after.totalXP).toBe(100)
    expect(isMissionUnlocked(after, 2)).toBe(true)
  })
})

describe('getNextMissionId', () => {
  it('points to the first unlocked, incomplete mission', () => {
    let p = createInitialProgress()
    expect(getNextMissionId(p)).toBe(1)
    p = applyMissionResult(p, result(1, true)).progress
    expect(getNextMissionId(p)).toBe(2)
  })

  it('falls back to Mission 1 when everything is complete', () => {
    let p = createInitialProgress()
    for (let i = 1; i <= 5; i++) p = applyMissionResult(p, result(i, true)).progress
    expect(getNextMissionId(p)).toBe(1)
  })
})
