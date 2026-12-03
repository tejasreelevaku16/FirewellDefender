import type { Badge } from '../types/game'

export const BADGES: Badge[] = [
  { id: 'first-defender', name: 'First Defender', description: 'Complete Mission 1', missionId: 1 },
  { id: 'port-protector', name: 'Port Protector', description: 'Complete Mission 2', missionId: 2 },
  { id: 'protocol-guardian', name: 'Protocol Guardian', description: 'Complete Mission 3', missionId: 3 },
  { id: 'intruder-stopper', name: 'Intruder Stopper', description: 'Complete Mission 4', missionId: 4 },
  { id: 'cybercore-hero', name: 'CyberCore Hero', description: 'Complete Mission 5', missionId: 5 },
]

export function getBadgeForMission(missionId: number): Badge | undefined {
  return BADGES.find((b) => b.missionId === missionId)
}

export function getBadge(id: string): Badge | undefined {
  return BADGES.find((b) => b.id === id)
}
