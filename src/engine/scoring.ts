import type { DecisionOutcome } from '../types/game'
import type { Decision, Packet } from '../types/packet'

export const MAX_HEALTH = 100
export const MIN_HEALTH = 0
/** A mission succeeds only when final health is strictly above this value. */
export const PASS_HEALTH_THRESHOLD = 60

export const SCORE_CORRECT = 10
export const SCORE_BLOCKED_LEGITIMATE = -10
export const SCORE_ALLOWED_MALICIOUS = -20
export const HEALTH_BLOCKED_LEGITIMATE = -10
export const HEALTH_ALLOWED_MALICIOUS = -20

export interface DecisionEvaluation {
  isCorrect: boolean
  outcome: DecisionOutcome
  scoreDelta: number
  healthDelta: number
}

export function evaluateDecision(packet: Packet, decision: Decision): DecisionEvaluation {
  if (decision === packet.correctDecision) {
    return { isCorrect: true, outcome: 'correct', scoreDelta: SCORE_CORRECT, healthDelta: 0 }
  }
  if (packet.classification === 'malicious') {
    return {
      isCorrect: false,
      outcome: 'allowed-malicious',
      scoreDelta: SCORE_ALLOWED_MALICIOUS,
      healthDelta: HEALTH_ALLOWED_MALICIOUS,
    }
  }
  return {
    isCorrect: false,
    outcome: 'blocked-legitimate',
    scoreDelta: SCORE_BLOCKED_LEGITIMATE,
    healthDelta: HEALTH_BLOCKED_LEGITIMATE,
  }
}

export function clampHealth(health: number): number {
  return Math.min(MAX_HEALTH, Math.max(MIN_HEALTH, health))
}

export function applyHealthChange(health: number, delta: number): number {
  return clampHealth(health + delta)
}

export function isMissionPassed(finalHealth: number): boolean {
  return finalHealth > PASS_HEALTH_THRESHOLD
}
