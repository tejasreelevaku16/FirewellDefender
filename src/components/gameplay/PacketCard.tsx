import { motion } from 'framer-motion'
import { AlertTriangle, Network } from 'lucide-react'
import type { Decision, Packet } from '../../types/packet'

interface Props {
  packet: Packet
  decision?: Decision
}

function Field({ label, value, mono = true }: { label: string; value: string | number; mono?: boolean }) {
  return (
    <div className="min-w-0 rounded-lg border border-line bg-navy-deep p-3">
      <dt className="label">{label}</dt>
      <dd className={`mt-1 break-words text-base text-mist ${mono ? 'font-mono' : ''}`}>{value}</dd>
    </div>
  )
}

export function PacketCard({ packet, decision }: Props) {
  return (
    <motion.article
      key={packet.id}
      data-testid="packet-card"
      data-packet-id={packet.id}
      aria-label="Packet under inspection"
      className={`panel relative p-4 sm:p-5 ${
        decision === 'ALLOW' ? 'border-defend/70' : decision === 'BLOCK' ? 'border-threat/70' : ''
      }`}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-soft">
          <Network className="h-4 w-4 text-defend" aria-hidden="true" /> Incoming packet
        </h2>
        {decision && (
          <span
            className={`chip ${decision === 'ALLOW' ? 'border-defend text-defend' : 'border-threat text-threat'}`}
          >
            {decision === 'ALLOW' ? 'Allowed' : 'Blocked'}
          </span>
        )}
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <Field label="Source IP" value={packet.sourceIP} />
        <Field label="Destination IP" value={packet.destinationIP} />
        <Field label="Destination port" value={packet.destinationPort} />
        <Field label="Protocol" value={packet.protocol} />
        <div className="sm:col-span-2">
          <Field label="Traffic description" value={packet.description} mono={false} />
        </div>
        <div className="sm:col-span-2">
          <div className="min-w-0 rounded-lg border border-warn/40 bg-warn/5 p-3">
            <dt className="label flex items-center gap-1 text-warn">
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Threat information
            </dt>
            <dd className="mt-1 break-words text-base text-mist">{packet.threatInformation}</dd>
          </div>
        </div>
      </dl>
    </motion.article>
  )
}
