import { describe, expect, it } from 'vitest'
import { PACKETS_BY_ID } from '../data/packets'
import { applyHealthChange, clampHealth, evaluateDecision, isMissionPassed } from './scoring'

const legit = PACKETS_BY_ID['m1-01']
const malicious = PACKETS_BY_ID['m1-02']

describe('evaluateDecision', () => {
  it('awards +10 and no health loss for allowing legitimate traffic', () => {
    expect(evaluateDecision(legit, 'ALLOW')).toEqual({
      isCorrect: true, outcome: 'correct', scoreDelta: 10, healthDelta: 0,
    })
  })

  it('awards +10 and no health loss for blocking malicious traffic', () => {
    expect(evaluateDecision(malicious, 'BLOCK')).toEqual({
      isCorrect: true, outcome: 'correct', scoreDelta: 10, healthDelta: 0,
    })
  })

  it('penalizes blocking legitimate traffic with -10 score and -10 health', () => {
    expect(evaluateDecision(legit, 'BLOCK')).toEqual({
      isCorrect: false, outcome: 'blocked-legitimate', scoreDelta: -10, healthDelta: -10,
    })
  })

  it('penalizes allowing malicious traffic with -20 score and -20 health', () => {
    expect(evaluateDecision(malicious, 'ALLOW')).toEqual({
      isCorrect: false, outcome: 'allowed-malicious', scoreDelta: -20, healthDelta: -20,
    })
  })
})

describe('network health', () => {
  it('never drops below 0', () => {
    expect(applyHealthChange(10, -20)).toBe(0)
    expect(clampHealth(-50)).toBe(0)
  })

  it('never exceeds 100', () => {
    expect(applyHealthChange(95, 20)).toBe(100)
    expect(clampHealth(250)).toBe(100)
  })

  it('applies normal changes', () => {
    expect(applyHealthChange(100, -20)).toBe(80)
    expect(applyHealthChange(80, -10)).toBe(70)
  })
})

describe('isMissionPassed', () => {
  it('requires health strictly above 60', () => {
    expect(isMissionPassed(61)).toBe(true)
    expect(isMissionPassed(60)).toBe(false)
    expect(isMissionPassed(0)).toBe(false)
    expect(isMissionPassed(100)).toBe(true)
  })
})
