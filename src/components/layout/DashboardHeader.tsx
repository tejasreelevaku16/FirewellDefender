import { Logo } from '../common/Logo'

/** Faint network graph drawn behind the header. Decorative only. */
function NetworkBackdrop() {
  const nodes: Array<[number, number]> = [
    [40, 30], [120, 80], [200, 25], [280, 90], [350, 40], [430, 85], [510, 30],
  ]
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 120"
      preserveAspectRatio="xMaxYMid slice"
      className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-3/5 text-defend opacity-30 md:block"
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.5" fill="none">
        <polyline points={nodes.map((n) => n.join(',')).join(' ')} />
        <line x1="120" y1="80" x2="280" y2="90" />
        <line x1="200" y1="25" x2="350" y2="40" />
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 4 : 3} fill="currentColor" />
      ))}
    </svg>
  )
}

export function DashboardHeader() {
  return (
    <section className="panel relative overflow-hidden p-5 sm:p-7">
      <NetworkBackdrop />
      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center">
        <Logo size="lg" />
        <div className="min-w-0">
          <p className="label inline-flex items-center gap-2 text-defend">
            <span aria-hidden="true" className="h-1.5 w-1.5 animate-pulse rounded-full bg-defend" />
            CyberCore Security Operations Center
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-wide text-mist sm:text-4xl">FIREWALL DEFENDER</h1>
          <p className="mt-1 text-lg text-mist">Welcome, Network Defender</p>
          <p className="mt-1 text-sm italic text-soft">
            Every Packet Is a Decision. Every Decision Protects the Network.
          </p>
        </div>
      </div>
    </section>
  )
}
