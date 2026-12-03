import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  label: string
  value: ReactNode
  hint?: string
  icon: LucideIcon
}

export function StatCard({ label, value, hint, icon: Icon }: Props) {
  return (
    <div className="panel p-4 transition hover:border-soft/50">
      <div className="flex items-center justify-between">
        <span className="label">{label}</span>
        <Icon className="h-4 w-4 text-defend" aria-hidden="true" />
      </div>
      <p className="mt-2 font-mono text-2xl font-semibold text-mist">{value}</p>
      {hint && <p className="mt-1 text-xs text-soft">{hint}</p>}
    </div>
  )
}
