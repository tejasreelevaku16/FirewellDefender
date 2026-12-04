import { NavLink } from 'react-router-dom'
import { BookOpen, LayoutDashboard, ListChecks, Volume2, VolumeX } from 'lucide-react'
import { useGameProgress } from '../../hooks/useGameProgress'
import { Logo } from '../common/Logo'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/missions', label: 'Missions', icon: ListChecks, end: false },
  { to: '/how-to-play', label: 'How to Play', icon: BookOpen, end: false },
]

export function Navbar() {
  const { soundEnabled, toggleSound } = useGameProgress()

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-navy-deep/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2">
        <NavLink to="/" className="flex items-center gap-3 rounded-lg" aria-label="Firewall Defender home">
          <Logo />
          <span className="leading-tight">
            <span className="block text-sm font-bold tracking-widest text-mist">FIREWALL DEFENDER</span>
            <span className="block text-[11px] uppercase tracking-wider text-soft">CyberCore SOC</span>
          </span>
        </NavLink>

        <nav aria-label="Main" className="order-3 flex w-full items-center gap-1 sm:order-none sm:w-auto">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg px-2 text-sm sm:gap-2 sm:px-3 font-medium transition sm:flex-none ${
                  isActive ? 'bg-defend/15 text-defend' : 'text-soft hover:bg-navy-light hover:text-mist'
                }`
              }
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Disable sound effects' : 'Enable sound effects'}
          className="btn-ghost min-h-10 px-3"
        >
          {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
        </button>
      </div>
    </header>
  )
}
