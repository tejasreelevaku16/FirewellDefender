import { useContext } from 'react'
import { GameContext, type GameContextValue } from '../context/gameContext'

export function useGameProgress(): GameContextValue {
  const ctx = useContext(GameContext)
  if (!ctx) throw new Error('useGameProgress must be used inside GameProvider')
  return ctx
}
