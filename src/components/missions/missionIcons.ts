import { ArrowLeftRight, DoorOpen, Globe, ShieldAlert, ShieldCheck, type LucideIcon } from 'lucide-react'

/** One icon per mission, matching its security concept. */
export const MISSION_ICONS: Record<number, LucideIcon> = {
  1: Globe,
  2: DoorOpen,
  3: ArrowLeftRight,
  4: ShieldAlert,
  5: ShieldCheck,
}

export function getMissionIcon(id: number): LucideIcon {
  return MISSION_ICONS[id] ?? ShieldCheck
}
