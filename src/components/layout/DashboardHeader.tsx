import { Logo } from '../common/Logo'

export function DashboardHeader() {
  return (
    <section className="panel flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
      <Logo size="lg" />
      <div className="min-w-0">
        <p className="label text-defend">CyberCore Security Operations Center</p>
        <h1 className="mt-1 text-2xl font-bold tracking-wide text-mist sm:text-3xl">FIREWALL DEFENDER</h1>
        <p className="mt-1 text-lg text-mist">Welcome, Network Defender</p>
        <p className="mt-1 text-sm italic text-soft">
          Every Packet Is a Decision. Every Decision Protects the Network.
        </p>
      </div>
    </section>
  )
}
