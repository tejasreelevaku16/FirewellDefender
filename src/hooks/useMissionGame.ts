import { useCallback, useReducer } from 'react'
import { getPacketsForIds } from '../data/packets'
import {
  buildResult,
  createSession,
  getCurrentAnswer,
  getCurrentPacket,
  isLastPacket,
  nextPacket,
  submitDecision,
} from '../engine/gameEngine'
import type { AnswerRecord, MissionResult, MissionSession } from '../types/game'
import type { Mission } from '../types/mission'
import type { Decision, Packet } from '../types/packet'

type Action = { type: 'decide'; decision: Decision } | { type: 'next' } | { type: 'restart'; mission: Mission }

function reducer(session: MissionSession, action: Action): MissionSession {
  switch (action.type) {
    case 'decide':
      return submitDecision(session, action.decision)
    case 'next':
      return nextPacket(session)
    case 'restart':
      return createSession(action.mission.id, getPacketsForIds(action.mission.packetIds))
  }
}

export interface MissionGame {
  session: MissionSession
  packet: Packet
  answer: AnswerRecord | null
  isLast: boolean
  isFinished: boolean
  decide: (decision: Decision) => void
  next: () => void
  restart: () => void
  getResult: () => MissionResult
}

/** Holds the temporary state of one mission run. Nothing here is persisted. */
export function useMissionGame(mission: Mission): MissionGame {
  const [session, dispatch] = useReducer(reducer, mission, (m) =>
    createSession(m.id, getPacketsForIds(m.packetIds)),
  )

  const decide = useCallback((decision: Decision) => dispatch({ type: 'decide', decision }), [])
  const next = useCallback(() => dispatch({ type: 'next' }), [])
  const restart = useCallback(() => dispatch({ type: 'restart', mission }), [mission])

  return {
    session,
    packet: getCurrentPacket(session),
    answer: getCurrentAnswer(session),
    isLast: isLastPacket(session),
    isFinished: session.status === 'finished',
    decide,
    next,
    restart,
    getResult: () => buildResult(session),
  }
}
