/** Common service names for ports, shown as a label next to the port number. */
const PORT_SERVICES: Record<number, string> = {
  22: 'SSH',
  23: 'Telnet',
  25: 'SMTP',
  53: 'DNS',
  80: 'HTTP',
  123: 'NTP',
  161: 'SNMP',
  443: 'HTTPS',
  445: 'SMB',
  1194: 'OpenVPN',
  1433: 'SQL Server',
  3306: 'MySQL',
  3389: 'RDP',
  5432: 'PostgreSQL',
  8080: 'HTTP alt',
  8443: 'HTTPS alt',
}

export function getPortService(port: number): string | undefined {
  return PORT_SERVICES[port]
}

/** Private (10.x.x.x) addresses are inside CyberCore. Everything else is outside. */
export function getNetworkZone(ip: string): 'Internal' | 'External' {
  return ip.startsWith('10.') ? 'Internal' : 'External'
}
