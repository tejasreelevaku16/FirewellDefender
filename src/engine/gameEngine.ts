import type { AnswerRecord, MissionResult, MissionSession } from '../types/game'
import type { Decision, Packet } from '../types/packet'
import { calculateAccuracy } from '../utils/calculations'
import { applyHealthChange, evaluateDecision, isMissionPassed, MAX_HEALTH } from './scoring'

export function createSession(missionId: number, packets: Packet[]): MissionSession {
  if (packets.length === 0) throw new Error('A mission needs at least one packet')
  return {
    missionId,
    packets,
    currentIndex: 0,
    score: 0,
    health: MAX_HEALTH,
    correctCount: 0,
    incorrectCount: 0,
    threatsBlocked: 0,
    answers: [],
    status: 'playing',
  }
}

export function getCurrentPacket(session: MissionSession): Packet {
  return session.packets[session.currentIndex]
}

/** The answer for the packet on screen, or null while the player has not decided yet. */
export function getCurrentAnswer(session: MissionSession): AnswerRecord | null {
  return session.answers[session.currentIndex] ?? null
}

export function isLastPacket(session: MissionSession): boolean {
  return session.currentIndex === session.packets.length - 1
}

/**
 * Records the player's decision for the current packet.
 * Returns the same session object if the packet was already decided or the mission is over,
 * so a second click can never change the score.
 */
export function submitDecision(session: MissionSession, decision: Decision): MissionSession {
  if (session.status !== 'playing' || getCurrentAnswer(session)) return session

  const packet = getCurrentPacket(session)
  const evaluation = evaluateDecision(packet, decision)
  const answer: AnswerRecord = {
    packetId: packet.id,
    decision,
    expected: packet.correctDecision,
    isCorrect: evaluation.isCorrect,
    outcome: evaluation.outcome,
    scoreDelta: evaluation.scoreDelta,
    healthDelta: evaluation.healthDelta,
  }

  return {
    ...session,
    score: session.score + evaluation.scoreDelta,
    health: applyHealthChange(session.health, evaluation.healthDelta),
    correctCount: session.correctCount + (evaluation.isCorrect ? 1 : 0),
    incorrectCount: session.incorrectCount + (evaluation.isCorrect ? 0 : 1),
    threatsBlocked:
      session.threatsBlocked + (evaluation.isCorrect && packet.classification === 'malicious' ? 1 : 0),
    answers: [...session.answers, answer],
  }
}

/** Moves to the next packet. A packet cannot be skipped: nothing happens until it is decided. */
export function nextPacket(session: MissionSession): MissionSession {
  if (session.status !== 'playing' || !getCurrentAnswer(session)) return session
  if (isLastPacket(session)) return { ...session, status: 'finished' }
  return { ...session, currentIndex: session.currentIndex + 1 }
}

export function isFinished(session: MissionSession): boolean {
  return session.status === 'finished'
}

export function buildResult(session: MissionSession): MissionResult {
  const total = session.packets.length
  return {
    missionId: session.missionId,
    success: isFinished(session) && isMissionPassed(session.health),
    score: session.score,
    accuracy: calculateAccuracy(session.correctCount, total),
    correct: session.correctCount,
    incorrect: session.incorrectCount,
    total,
    finalHealth: session.health,
    threatsBlocked: session.threatsBlocked,
  }
}
