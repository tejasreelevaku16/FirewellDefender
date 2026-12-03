import { describe, expect, it } from 'vitest'
import { MISSIONS } from '../data/missions'
import { getPacketsForIds } from '../data/packets'
import type { Decision } from '../types/packet'
import {
  buildResult,
  createSession,
  getCurrentAnswer,
  getCurrentPacket,
  nextPacket,
  submitDecision,
} from './gameEngine'

const mission1 = MISSIONS[0]
const fresh = () => createSession(mission1.id, getPacketsForIds(mission1.packetIds))
const opposite = (d: Decision): Decision => (d === 'ALLOW' ? 'BLOCK' : 'ALLOW')

/** Plays the whole mission; `wrongAt` lists packet indexes to answer incorrectly. */
function play(wrongAt: number[] = [], missionIndex = 0) {
  const m = MISSIONS[missionIndex]
  let s = createSession(m.id, getPacketsForIds(m.packetIds))
  for (let i = 0; i < s.packets.length; i++) {
    const right = getCurrentPacket(s).correctDecision
    s = submitDecision(s, wrongAt.includes(i) ? opposite(right) : right)
    s = nextPacket(s)
  }
  return s
}

describe('submitDecision', () => {
  it('scores a correct ALLOW of legitimate traffic', () => {
    const s = submitDecision(fresh(), 'ALLOW') // m1-01 is legitimate
    expect(s.score).toBe(10)
    expect(s.health).toBe(100)
    expect(s.correctCount).toBe(1)
    expect(getCurrentAnswer(s)?.isCorrect).toBe(true)
  })

  it('scores a correct BLOCK of malicious traffic', () => {
    let s = submitDecision(fresh(), 'ALLOW')
    s = nextPacket(s) // m1-02 is malicious
    s = submitDecision(s, 'BLOCK')
    expect(s.score).toBe(20)
    expect(s.threatsBlocked).toBe(1)
  })

  it('penalizes allowing malicious traffic', () => {
    let s = nextPacket(submitDecision(fresh(), 'ALLOW'))
    s = submitDecision(s, 'ALLOW')
    expect(s.score).toBe(10 - 20)
    expect(s.health).toBe(80)
    expect(s.incorrectCount).toBe(1)
    expect(getCurrentAnswer(s)?.outcome).toBe('allowed-malicious')
  })

  it('penalizes blocking legitimate traffic', () => {
    const s = submitDecision(fresh(), 'BLOCK')
    expect(s.score).toBe(-10)
    expect(s.health).toBe(90)
    expect(getCurrentAnswer(s)?.outcome).toBe('blocked-legitimate')
  })

  it('ignores a second decision on the same packet', () => {
    const once = submitDecision(fresh(), 'BLOCK')
    const twice = submitDecision(once, 'ALLOW')
    expect(twice).toBe(once)
    expect(twice.answers).toHaveLength(1)
    expect(twice.score).toBe(-10)
  })

  it('keeps health within 0..100 even after many mistakes', () => {
    const s = play(Array.from({ length: 10 }, (_, i) => i))
    expect(s.health).toBeGreaterThanOrEqual(0)
    expect(s.health).toBeLessThanOrEqual(100)
  })
})

describe('nextPacket', () => {
  it('cannot skip a packet that has no decision', () => {
    const s = fresh()
    expect(nextPacket(s)).toBe(s)
    expect(nextPacket(s).currentIndex).toBe(0)
  })

  it('advances after a decision', () => {
    const s = nextPacket(submitDecision(fresh(), 'ALLOW'))
    expect(s.currentIndex).toBe(1)
    expect(getCurrentAnswer(s)).toBeNull()
  })

  it.each(MISSIONS.map((m, i) => [m.id, m.packetIds.length, i]))(
    'mission %i advances through all %i packets and then finishes',
    (_id, count, index) => {
      const s = play([], index)
      expect(s.answers).toHaveLength(count)
      expect(s.status).toBe('finished')
      expect(s.correctCount).toBe(count)
    },
  )

  it('does nothing once finished', () => {
    const done = play()
    expect(nextPacket(done)).toBe(done)
    expect(submitDecision(done, 'ALLOW')).toBe(done)
  })
})

describe('buildResult', () => {
  it('reports a perfect run as a success with 100% accuracy', () => {
    const r = buildResult(play())
    expect(r).toMatchObject({ success: true, accuracy: 100, score: 100, finalHealth: 100, incorrect: 0 })
  })

  it('succeeds with one mistake (health 80 or 90)', () => {
    expect(buildResult(play([1])).success).toBe(true) // allowing malicious: 80%
  })

  it('fails when health ends at exactly 60%', () => {
    // m1-02 and m1-04 are malicious: two allowed threats = 60%
    const r = buildResult(play([1, 3]))
    expect(r.finalHealth).toBe(60)
    expect(r.success).toBe(false)
    expect(r.score).toBe(8 * 10 - 2 * 20) // 8 correct, 2 allowed threats
  })

  it('still reports score and accuracy for a failed mission', () => {
    const r = buildResult(play([0, 1, 2, 3, 4]))
    expect(r.success).toBe(false)
    expect(r.accuracy).toBe(50)
    expect(r.correct).toBe(5)
    expect(r.incorrect).toBe(5)
  })

  it('is not a success before the mission is finished', () => {
    expect(buildResult(fresh()).success).toBe(false)
  })
})
