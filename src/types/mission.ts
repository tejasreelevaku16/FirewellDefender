export type Difficulty = 'Beginner' | 'Easy' | 'Intermediate' | 'Advanced Beginner'

export interface Mission {
  id: number
  title: string
  description: string
  concept: string
  difficulty: Difficulty
  rewardXP: number
  story: string
  objective: string
  conceptSummary: string
  packetIds: string[]
}
