import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { MissionBriefing } from '../components/missions/MissionBriefing'
import { getMission } from '../data/missions'
import { isMissionUnlocked } from '../engine/missionManager'
import { useGameProgress } from '../hooks/useGameProgress'

export default function MissionBriefingPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { progress } = useGameProgress()
  const missionId = Number(id)
  const mission = Number.isInteger(missionId) ? getMission(missionId) : undefined

  if (!mission) return <Navigate to="/missions" replace />
  if (!isMissionUnlocked(progress, mission.id)) return <Navigate to="/missions" replace />

  return <MissionBriefing mission={mission} onStart={() => navigate(`/mission/${mission.id}/play`)} />
}
