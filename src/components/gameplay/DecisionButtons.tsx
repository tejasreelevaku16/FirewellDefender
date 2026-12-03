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
        className="btn min-h-16 border-defend/60 bg-defend/15 text-base text-defend hover:bg-defend hover:text-ink"
      >
        <ShieldCheck className="h-5 w-5" aria-hidden="true" /> ALLOW
      </button>
      <button
        type="button"
        aria-label="Block packet"
        disabled={disabled}
        onClick={() => onDecide('BLOCK')}
        className="btn min-h-16 border-threat/60 bg-threat/15 text-base text-threat hover:bg-threat hover:text-white"
      >
        <Ban className="h-5 w-5" aria-hidden="true" /> BLOCK
      </button>
    </div>
  )
}
