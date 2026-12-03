import { describe, expect, it } from 'vitest'
import { MISSIONS } from './missions'
import { PACKETS, PACKETS_BY_ID } from './packets'

const DOC_RANGES = ['192.0.2.', '198.51.100.', '203.0.113.']
const isPrivate = (ip: string) => ip.startsWith('10.')
const isSimulatedAddress = (ip: string) => isPrivate(ip) || DOC_RANGES.some((r) => ip.startsWith(r))

describe('packet data', () => {
  it('has unique ids', () => {
    expect(new Set(PACKETS.map((p) => p.id)).size).toBe(PACKETS.length)
  })

  it.each(PACKETS.map((p) => [p.id, p] as const))('%s is complete and consistent', (_id, p) => {
    for (const field of ['sourceIP', 'destinationIP', 'description', 'threatInformation', 'explanation', 'securityConcept'] as const) {
      expect(p[field].trim().length).toBeGreaterThan(0)
    }
    expect(['TCP', 'UDP']).toContain(p.protocol)
    expect(p.destinationPort).toBeGreaterThan(0)
    expect(p.destinationPort).toBeLessThanOrEqual(65535)
    expect(p.correctDecision).toBe(p.classification === 'legitimate' ? 'ALLOW' : 'BLOCK')
  })

  it('uses only private or documentation IP ranges', () => {
    for (const p of PACKETS) {
      expect(isSimulatedAddress(p.sourceIP), `${p.id} source ${p.sourceIP}`).toBe(true)
      expect(isSimulatedAddress(p.destinationIP), `${p.id} destination ${p.destinationIP}`).toBe(true)
    }
  })
})

describe('missions', () => {
  const expected = [
    { id: 1, packets: 10, xp: 100 },
    { id: 2, packets: 10, xp: 150 },
    { id: 3, packets: 12, xp: 200 },
    { id: 4, packets: 12, xp: 250 },
    { id: 5, packets: 15, xp: 300 },
  ]

  it.each(expected)('mission $id has $packets packets and rewards $xp XP', ({ id, packets, xp }) => {
    const m = MISSIONS.find((x) => x.id === id)!
    expect(m.packetIds).toHaveLength(packets)
    expect(m.rewardXP).toBe(xp)
    for (const pid of m.packetIds) expect(PACKETS_BY_ID[pid]).toBeDefined()
  })

  it('mixes allow and block answers in every mission, and no packet is reused', () => {
    const all = MISSIONS.flatMap((m) => m.packetIds)
    expect(new Set(all).size).toBe(all.length)
    for (const m of MISSIONS) {
      const decisions = new Set(m.packetIds.map((id) => PACKETS_BY_ID[id].correctDecision))
      expect(decisions.size).toBe(2)
    }
  })

  it('includes unfamiliar-but-legitimate external sources', () => {
    const legitExternal = PACKETS.filter(
      (p) => p.classification === 'legitimate' && DOC_RANGES.some((r) => p.sourceIP.startsWith(r)),
    )
    expect(legitExternal.length).toBeGreaterThanOrEqual(5)
  })

  it('covers the required port scenarios in Mission 2', () => {
    const ports = new Set(MISSIONS[1].packetIds.map((id) => PACKETS_BY_ID[id].destinationPort))
    for (const port of [443, 53, 22]) expect(ports.has(port)).toBe(true)
    const ssh = MISSIONS[1].packetIds.map((id) => PACKETS_BY_ID[id]).filter((p) => p.destinationPort === 22)
    expect(new Set(ssh.map((p) => p.correctDecision)).size).toBe(2) // port alone never decides
  })
})
