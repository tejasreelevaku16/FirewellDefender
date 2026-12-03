import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'

interface Topic {
  title: string
  body: string
  example: string
}

const topics: Topic[] = [
  {
    title: 'What is a firewall?',
    body: 'A firewall is a security guard for a network. It looks at each connection trying to get in or out and decides whether to allow it or block it, based on rules.',
    example: 'A visitor asking for the public website is let in. A stranger trying the back door of the database is stopped.',
  },
  {
    title: 'What is an IP address?',
    body: 'An IP address is the number that identifies a device on a network, like a street address for a house. Every packet shows where it comes from (source) and where it is going (destination).',
    example: '10.0.1.15 is an employee laptop inside CyberCore. 203.0.113.45 is a device on the internet. An address you do not recognize is not a threat on its own.',
  },
  {
    title: 'What is a port?',
    body: 'A port is a numbered door on a device. Each service listens on its own door. The port tells you which service the packet wants to reach.',
    example: 'Port 443 is secure web traffic (HTTPS). Port 53 is DNS. Port 22 is SSH, remote administration. A port is not good or bad by itself. SSH is fine for an approved administrator and a problem from an unknown source.',
  },
  {
    title: 'What are TCP and UDP?',
    body: 'These are two ways to send data. TCP sets up a connection first and checks that everything arrives, so it suits web pages, email and file sharing. UDP just sends data quickly without that setup, which suits DNS lookups, time sync and VPN tunnels.',
    example: 'A website over UDP port 80 when the server only speaks TCP is unexpected and worth blocking. A DNS question over UDP port 53 from a staff laptop is normal.',
  },
  {
    title: 'What is legitimate traffic?',
    body: 'Legitimate traffic is connections that belong: staff doing their work, customers using the public website, partners with an agreement, and approved administrators.',
    example: 'An employee on the VPN opening the HR portal. A customer loading the company site from an address you have never seen.',
  },
  {
    title: 'What is malicious traffic?',
    body: 'Malicious traffic is a connection that tries to get in without permission or cause harm: repeated password guessing, probing hidden pages, floods, spoofed addresses and infected machines calling home.',
    example: '25 failed SSH logins in one minute. A workstation contacting a flagged host every 30 seconds.',
  },
  {
    title: 'When should traffic be allowed or blocked?',
    body: 'Read the description and the threat information. Ask: who is connecting, to what service, over which port and protocol, and is that authorized? Allow it when the answer fits an approved purpose. Block it when it does not, or when the behavior looks like an attack.',
    example: 'Allow: a scheduled backup at 2 AM from a registered system. Block: an unknown source asking for the database directly.',
  },
]

const scoring = [
  ['Correct decision', '+10 score, no health loss'],
  ['Blocked legitimate traffic', '-10 score, -10% health'],
  ['Allowed malicious traffic', '-20 score, -20% health'],
]

export default function HowToPlay() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header>
        <h1 className="text-2xl font-bold">How to Play</h1>
        <p className="mt-1 text-soft">
          You are a Network Defender at CyberCore. Inspect each packet, then choose ALLOW or BLOCK. You learn from the explanation after every decision.
        </p>
      </header>

      <section className="panel p-5" aria-labelledby="rules-title">
        <h2 id="rules-title" className="text-lg font-semibold">
          The rules
        </h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-soft">
          <li>Network health starts at 100%.</li>
          <li>Inspect every packet in the mission. You cannot skip one.</li>
          <li>To pass, finish with network health above 60%.</li>
          <li>XP is awarded the first time you complete a mission. Replays do not give XP again.</li>
        </ul>
        <table className="mt-4 w-full text-left text-sm">
          <caption className="sr-only">Scoring</caption>
          <thead>
            <tr className="border-b border-line text-soft">
              <th className="py-2 pr-3 font-medium">Result</th>
              <th className="py-2 font-medium">Effect</th>
            </tr>
          </thead>
          <tbody>
            {scoring.map(([a, b]) => (
              <tr key={a} className="border-b border-line/60 last:border-0">
                <td className="py-2 pr-3">{a}</td>
                <td className="py-2 font-mono text-xs sm:text-sm">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {topics.map((t) => (
        <section key={t.title} className="panel p-5">
          <h2 className="text-lg font-semibold text-defend">{t.title}</h2>
          <p className="mt-2 text-mist">{t.body}</p>
          <p className="mt-3 rounded-lg border border-line bg-navy-deep p-3 text-sm text-soft">
            <span className="label mr-2">Example</span>
            {t.example}
          </p>
        </section>
      ))}

      <Link to="/missions" className="btn-primary w-full sm:w-auto">
        <Play className="h-4 w-4" aria-hidden="true" /> Go to Missions
      </Link>
    </div>
  )
}
