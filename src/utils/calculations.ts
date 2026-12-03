export function calculateAccuracy(correct: number, total: number): number {
  if (total <= 0) return 0
  return Math.round((correct / total) * 100)
}

export type HealthTone = 'good' | 'warning' | 'critical'

/** Above the pass threshold is good, 31 to 60 is a warning, 30 and below is critical. */
export function getHealthTone(health: number): HealthTone {
  if (health > 60) return 'good'
  if (health > 30) return 'warning'
  return 'critical'
}

export function getPerformanceFeedback(success: boolean, accuracy: number, health: number): string {
  if (success) {
    if (accuracy === 100) {
      return 'Flawless. Every packet was handled correctly and the network never took damage.'
    }
    if (accuracy >= 80) {
      return 'Strong work. A few mistakes slipped through, but the network held up.'
    }
    return 'Mission complete, but only just. Review the explanations and try again for a higher score.'
  }
  if (health <= 0) {
    return 'The network was overwhelmed. Read each threat note carefully and look for the reason behind every decision.'
  }
  if (accuracy >= 50) {
    return 'Close. Too many threats got through or too much real traffic was blocked. Check the explanations and retry.'
  }
  return 'The network took heavy damage. Remember: decide from the scenario and threat information, not from the address or port alone.'
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`
}
