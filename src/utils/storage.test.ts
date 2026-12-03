import { describe, expect, it } from 'vitest'
import { applyMissionResult, createInitialProgress } from '../engine/missionManager'
import type { MissionResult } from '../types/game'
import { PROGRESS_KEY, loadProgress, sanitizeProgress, saveProgress } from './storage'

const win = (missionId: number): MissionResult => ({
  missionId, success: true, score: 100, accuracy: 100, correct: 10, incorrect: 0,
  total: 10, finalHealth: 90, threatsBlocked: 4,
})

describe('progress persistence', () => {
  it('returns fresh progress when nothing is saved', () => {
    expect(loadProgress()).toEqual(createInitialProgress())
  })

  it('saves and reloads XP, completed missions, unlocks, badges and best scores', () => {
    let p = applyMissionResult(createInitialProgress(), win(1)).progress
    p = applyMissionResult(p, win(2)).progress
    saveProgress(p)
    const loaded = loadProgress() // simulates a page refresh
    expect(loaded.totalXP).toBe(250)
    expect(loaded.completedMissions).toEqual([1, 2])
    expect(loaded.unlockedMissions).toEqual([1, 2, 3])
    expect(loaded.badges).toEqual(['first-defender', 'port-protector'])
    expect(loaded.bestScores).toEqual({ 1: 100, 2: 100 })
    expect(loaded.stats.packetsInspected).toBe(20)
  })

  it('does not award XP again for a mission completed before the refresh', () => {
    saveProgress(applyMissionResult(createInitialProgress(), win(1)).progress)
    const { progress, outcome } = applyMissionResult(loadProgress(), win(1))
    expect(outcome.xpEarned).toBe(0)
    expect(progress.totalXP).toBe(100)
  })

  it('recovers from corrupted storage', () => {
    window.localStorage.setItem(PROGRESS_KEY, '{not json')
    expect(loadProgress()).toEqual(createInitialProgress())
  })
})

describe('sanitizeProgress', () => {
  it('rejects invalid values and always keeps Mission 1 unlocked', () => {
    const p = sanitizeProgress({
      totalXP: -5, completedMissions: [9, 'x', 2, 2], unlockedMissions: 'no', badges: ['fake', 'first-defender'],
      bestScores: { 1: 'bad', 2: 40, 99: 1 }, lastNetworkHealth: 500,
    })
    expect(p.totalXP).toBe(0)
    expect(p.completedMissions).toEqual([2])
    expect(p.unlockedMissions).toEqual([1, 2, 3])
    expect(p.badges).toEqual(['first-defender'])
    expect(p.bestScores).toEqual({ 2: 40 })
    expect(p.lastNetworkHealth).toBe(100)
  })

  it('returns defaults for non-object input', () => {
    expect(sanitizeProgress(null)).toEqual(createInitialProgress())
    expect(sanitizeProgress([1, 2])).toEqual(createInitialProgress())
  })
})
