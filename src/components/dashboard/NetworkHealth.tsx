import { NetworkHealthBar } from '../gameplay/NetworkHealthBar'

export function NetworkHealth({ health }: { health: number }) {
  return (
    <div className="panel p-4 sm:col-span-2 lg:col-span-1">
      <NetworkHealthBar health={health} label="Network health" />
      <p className="mt-2 text-xs text-soft">Final health of your most recent mission.</p>
    </div>
  )
}
