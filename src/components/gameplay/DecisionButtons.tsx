import { Ban, ShieldCheck } from 'lucide-react'
import type { Decision } from '../../types/packet'

interface Props {
  onDecide: (decision: Decision) => void
  disabled: boolean
}

export function DecisionButtons({ onDecide, disabled }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3" role="group" aria-label="Firewall decision">
      <button
        type="button"
        aria-label="Allow packet"
        disabled={disabled}
        onClick={() => onDecide('ALLOW')}
        className="btn flex-col gap-1 min-h-20 border-defend/60 bg-defend/10 py-3 text-defend hover:-translate-y-0.5 hover:bg-defend hover:text-ink hover:shadow-lg hover:shadow-defend/20"
      >
        <span className="flex items-center gap-2 text-lg font-bold tracking-wide">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" /> ALLOW
        </span>
        <span className="text-xs font-medium opacity-80">Let it into the network</span>
      </button>
      <button
        type="button"
        aria-label="Block packet"
        disabled={disabled}
        onClick={() => onDecide('BLOCK')}
        className="btn flex-col gap-1 min-h-20 border-threat/60 bg-threat/10 py-3 text-threat hover:-translate-y-0.5 hover:bg-threat hover:text-white hover:shadow-lg hover:shadow-threat/20"
      >
        <span className="flex items-center gap-2 text-lg font-bold tracking-wide">
          <Ban className="h-5 w-5" aria-hidden="true" /> BLOCK
        </span>
        <span className="text-xs font-medium opacity-80">Stop it at the firewall</span>
      </button>
    </div>
  )
}
