import type { Mission } from '../types/mission'
import { MISSION_PACKET_IDS } from './packets'

export const MISSIONS: Mission[] = [
  {
    id: 1,
    title: 'First Line of Defense',
    description: 'Tell trusted connections from unauthorized ones.',
    concept: 'IP filtering',
    difficulty: 'Beginner',
    rewardXP: 100,
    story:
      "CyberCore's network is receiving unexpected external connections. Some come from customers and partners. Others do not belong. Your first shift starts now.",
    objective:
      'Inspect 10 packets. Allow legitimate connections and block unauthorized ones. Finish with network health above 60%.',
    conceptSummary:
      'IP filtering decides who may connect based on the source address and what you know about it: trusted internal devices, approved partners and blocklisted sources. An address you have never seen is not automatically a threat.',
    packetIds: MISSION_PACKET_IDS[1],
  },
  {
    id: 2,
    title: 'Port Under Attack',
    description: 'Decide which service connections are authorized.',
    concept: 'Port filtering',
    difficulty: 'Easy',
    rewardXP: 150,
    story:
      "CyberCore's servers are receiving unexpected connection attempts aimed at company services. Web and DNS must keep working. Everything else needs a reason.",
    objective:
      'Inspect 10 packets. Recognize legitimate web and DNS services and block unauthorized access to restricted services. Finish with network health above 60%.',
    conceptSummary:
      'A port identifies a service on a machine, such as 443 for HTTPS, 53 for DNS and 22 for SSH. No port is good or bad by itself. The same port can be fine for an approved administrator and a threat from an unknown source.',
    packetIds: MISSION_PACKET_IDS[2],
  },
  {
    id: 3,
    title: 'Protocol Protection',
    description: 'Check that the protocol matches the service.',
    concept: 'TCP and UDP',
    difficulty: 'Intermediate',
    rewardXP: 200,
    story:
      "Unexpected network activity has been detected across CyberCore's systems. Some of it uses protocols the services do not expect.",
    objective:
      'Inspect 12 packets. Compare the protocol with what each service expects and block suspicious use. Finish with network health above 60%.',
    conceptSummary:
      'TCP sets up a reliable connection first and is used for web, email and file sharing. UDP is lighter and faster and is used for DNS lookups, time sync and VPN tunnels. A mismatch between protocol and service is a warning sign, but a matching protocol does not prove the traffic is safe.',
    packetIds: MISSION_PACKET_IDS[3],
  },
  {
    id: 4,
    title: 'Stop the Intruder',
    description: 'Spot attack patterns without blocking real staff.',
    concept: 'Traffic filtering and firewall decisions',
    difficulty: 'Intermediate',
    rewardXP: 250,
    story:
      'CyberCore has detected repeated unauthorized access attempts. Some traffic looks odd but is genuine. Block the intruder, not the employees.',
    objective:
      'Inspect 12 packets. Block attack patterns, protect sensitive services and allow legitimate company traffic, including cases that only look suspicious. Finish with network health above 60%.',
    conceptSummary:
      'Good firewall decisions combine source, destination, port, protocol and behavior. Repeated failures, probing and unauthorized admin access are attack patterns. Heavy use, night-time jobs and new locations can be normal. Blocking real work is a failure too.',
    packetIds: MISSION_PACKET_IDS[4],
  },
  {
    id: 5,
    title: 'Save CyberCore',
    description: 'Defend the whole network against a coordinated attack.',
    concept: 'Complete network defense',
    difficulty: 'Advanced Beginner',
    rewardXP: 300,
    story:
      'CyberCore is under a coordinated simulated attack. Customers, staff and attackers are all connecting at once. The whole network depends on your decisions.',
    objective:
      'Inspect 15 mixed packets using everything you learned about IP addresses, ports, protocols and behavior. Finish with network health above 60%.',
    conceptSummary:
      'Real defense uses all the clues together: who is connecting, to what, over which port and protocol, and whether the behavior fits an authorized purpose.',
    packetIds: MISSION_PACKET_IDS[5],
  },
]

export const TOTAL_MISSIONS = MISSIONS.length

export function getMission(id: number): Mission | undefined {
  return MISSIONS.find((m) => m.id === id)
}

export const TOTAL_XP_AVAILABLE = MISSIONS.reduce((sum, m) => sum + m.rewardXP, 0)
