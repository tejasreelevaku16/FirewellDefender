import type { Decision, Packet } from './packet'

export type DecisionOutcome = 'correct' | 'blocked-legitimate' | 'allowed-malicious'

export interface AnswerRecord {
  packetId: string
  decision: Decision
  expected: Decision
  isCorrect: boolean
  outcome: DecisionOutcome
  scoreDelta: number
  healthDelta: number
}

export interface MissionSession {
  missionId: number
  packets: Packet[]
  currentIndex: number
  score: number
  health: number
  correctCount: number
  incorrectCount: number
  threatsBlocked: number
  /** answers[i] belongs to packets[i]. A packet is decided when answers.length > its index. */
  answers: AnswerRecord[]
  status: 'playing' | 'finished'
}

export interface MissionResult {
  missionId: number
  success: boolean
  score: number
  accuracy: number
  correct: number
  incorrect: number
  total: number
  finalHealth: number
  threatsBlocked: number
}

/** A result after progression has been applied (XP and badges are known). */
export interface MissionOutcome extends MissionResult {
  xpEarned: number
  newBadges: string[]
  firstCompletion: boolean
}

export interface Badge {
  id: string
  name: string
  description: string
  missionId: number
}

export interface PlayerStats {
  missionsAttempted: number
  packetsInspected: number
  correctDecisions: number
  incorrectDecisions: number
  threatsBlocked: number
}

export interface GameProgress {
  totalXP: number
  completedMissions: number[]
  unlockedMissions: number[]
  badges: string[]
  bestScores: Record<number, number>
  stats: PlayerStats
  /** Final health of the most recently played mission, shown on the dashboard. */
  lastNetworkHealth: number
}
