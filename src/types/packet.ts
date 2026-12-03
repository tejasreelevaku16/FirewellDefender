export type Decision = 'ALLOW' | 'BLOCK'
export type Protocol = 'TCP' | 'UDP'
export type Classification = 'legitimate' | 'malicious'

export interface Packet {
  id: string
  sourceIP: string
  destinationIP: string
  destinationPort: number
  protocol: Protocol
  description: string
  threatInformation: string
  classification: Classification
  correctDecision: Decision
  explanation: string
  securityConcept: string
}
