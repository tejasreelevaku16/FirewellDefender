import { motion } from 'framer-motion'
import { AlertTriangle, ArrowDown, ArrowRight, CircleCheck, ShieldAlert, Terminal } from 'lucide-react'
import type { DecisionOutcome } from '../../types/game'
import type { Decision, Packet } from '../../types/packet'
import { getNetworkZone, getPortService } from '../../utils/network'

interface Props {
  packet: Packet
  decision?: Decision
  outcome?: DecisionOutcome
}

function Field({
  label,
  children,
  tag,
  highlight = false,
}: {
  label: string
  children: React.ReactNode
  tag?: string
  highlight?: boolean
}) {
  return (
    <dl
      className={`min-w-0 rounded-lg border p-3 ${
        highlight ? 'border-defend/40 bg-defend/[0.06]' : 'border-line bg-navy-deep/80'
      }`}
    >
      <dt className="label flex items-center justify-between gap-2">
        <span>{label}</span>
        {tag && <span className="rounded border border-line px-1.5 py-px text-[10px] normal-case tracking-normal">{tag}</span>}
      </dt>
      <dd className="mt-1.5 break-words text-mist">{children}</dd>
    </dl>
  )
}

export function PacketCard({ packet, decision, outcome }: Props) {
  const decided = decision !== undefined
  const malicious = packet.classification === 'malicious'
  // Shake once when a threat was let through.
  const alert = outcome === 'allowed-malicious'
  const service = getPortService(packet.destinationPort)

  const frame = !decided
    ? 'border-line'
    : malicious
      ? 'border-threat/70'
      : 'border-defend/70'

  return (
    <motion.article
      data-testid="packet-card"
      data-packet-id={packet.id}
      aria-label="Packet under inspection"
      className={`panel relative overflow-hidden ${frame}`}
      initial={{ opacity: 0, x: 40 }}
      animate={alert ? { opacity: 1, x: [0, -8, 8, -5, 5, 0] } : { opacity: 1, x: 0 }}
      transition={{ duration: alert ? 0.45 : 0.3, ease: 'easeOut' }}
    >
      {/* Console-style title bar */}
      <div className="flex items-center justify-between gap-2 border-b border-line bg-navy-deep/70 px-4 py-2.5">
        <h2 className="flex min-w-0 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-soft">
          <Terminal className="h-4 w-4 shrink-0 text-defend" aria-hidden="true" />
          <span className="sm:hidden">Packet</span>
          <span className="hidden truncate sm:inline">Incoming packet</span>
          <span className="hidden font-mono text-[11px] normal-case text-soft/70 sm:inline">#{packet.id}</span>
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          {!decided && (
            <span className="chip border-warn/50 bg-warn/10 text-warn">
              <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-warn" /> Awaiting decision
            </span>
          )}
          {decided && (
            <>
              <span className={`chip ${decision === 'ALLOW' ? 'border-defend text-defend' : 'border-threat text-threat'}`}>
                {decision === 'ALLOW' ? 'Allowed' : 'Blocked'}
              </span>
              <span
                className={`chip ${
                  malicious ? 'border-threat/60 bg-threat/10 text-threat' : 'border-defend/60 bg-defend/10 text-defend'
                }`}
              >
                {malicious ? <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" /> : <CircleCheck className="h-3.5 w-3.5" aria-hidden="true" />}
                {malicious ? 'Malicious traffic' : 'Legitimate traffic'}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="space-y-3 p-4 sm:p-5">
        {/* Source -> destination */}
        <div className="grid grid-cols-1 items-stretch gap-2 sm:grid-cols-[1fr_auto_1fr]">
          <Field label="Source IP" tag={getNetworkZone(packet.sourceIP)}>
            <span className="font-mono text-xl font-semibold tracking-tight sm:text-2xl">{packet.sourceIP}</span>
          </Field>
          <div aria-hidden="true" className="flex items-center justify-center text-defend">
            <ArrowDown className="h-5 w-5 sm:hidden" />
            <ArrowRight className="hidden h-5 w-5 sm:block" />
          </div>
          <Field label="Destination IP" tag={getNetworkZone(packet.destinationIP)}>
            <span className="font-mono text-xl font-semibold tracking-tight sm:text-2xl">{packet.destinationIP}</span>
          </Field>
        </div>

        {/* Port and protocol */}
        <div className="grid grid-cols-2 gap-2">
          <Field label="Destination port" tag={service} highlight>
            <span className="font-mono text-xl font-semibold text-defend sm:text-2xl">{packet.destinationPort}</span>
          </Field>
          <Field label="Protocol" highlight>
            <span
              className={`inline-flex rounded border px-2 py-0.5 font-mono text-xl font-semibold sm:text-2xl ${
                packet.protocol === 'TCP' ? 'border-cyan-400/40 text-cyan-300' : 'border-violet-400/40 text-violet-300'
              }`}
            >
              {packet.protocol}
            </span>
          </Field>
        </div>

        <Field label="Traffic description">
          <span className="text-base">{packet.description}</span>
        </Field>

        <dl
          className={`min-w-0 rounded-lg border p-3 ${
            decided && malicious
              ? 'border-threat/50 bg-threat/[0.07]'
              : decided
                ? 'border-defend/40 bg-defend/[0.05]'
                : 'border-warn/40 bg-warn/[0.05]'
          }`}
        >
          <dt className={`label flex items-center gap-1.5 ${decided ? (malicious ? 'text-threat' : 'text-defend') : 'text-warn'}`}>
            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" /> Threat information
          </dt>
          <dd className="mt-1.5 break-words text-base font-medium leading-relaxed text-mist sm:text-lg">
            {packet.threatInformation}
          </dd>
        </dl>
      </div>
    </motion.article>
  )
}
