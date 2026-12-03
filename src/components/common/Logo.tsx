import { ShieldCheck } from 'lucide-react'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const box = size === 'lg' ? 'h-14 w-14' : 'h-9 w-9'
  const icon = size === 'lg' ? 'h-8 w-8' : 'h-5 w-5'
  return (
    <span
      aria-hidden="true"
      className={`${box} inline-flex shrink-0 items-center justify-center rounded-lg border border-defend/40 bg-defend/10 text-defend`}
    >
      <ShieldCheck className={icon} />
    </span>
  )
}
