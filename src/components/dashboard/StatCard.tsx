import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  label: string
  value: ReactNode
  hint?: string
  icon: LucideIcon
  /** Optional 0-100 value that draws a thin progress line under the card. */
  progress?: number
}

export function StatCard({ label, value, hint, icon: Icon, progress }: Props) {
  return (
    <div className="panel group relative overflow-hidden p-4 transition duration-200 hover:-translate-y-0.5 hover:border-defend/40">
      <div className="flex items-center justify-between gap-2">
        <span className="label">{label}</span>
        <span className="icon-tile h-8 w-8 border-defend/30 bg-defend/10 text-defend transition group-hover:bg-defend/20">
          <Icon className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
      <p className="mt-3 break-words font-mono text-2xl font-semibold text-mist">{value}</p>
      {hint && <p className="mt-1 text-xs text-soft">{hint}</p>}
      {progress !== undefined && (
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-line" aria-hidden="true">
          <div className="h-full bg-defend transition-all duration-700" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  )
}
