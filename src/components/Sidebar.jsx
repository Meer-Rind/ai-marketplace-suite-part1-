import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Sparkles, Radar, LineChart, Boxes, X } from 'lucide-react'

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/listing-optimizer', label: 'AI Listing Optimizer', icon: Sparkles },
  { to: '/competitor-analyzer', label: 'Competitor Analyzer', icon: Radar },
  { to: '/product-research', label: 'Product Research', icon: LineChart },
]

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed z-50 inset-y-0 left-0 w-64 shrink-0 transform border-r border-white/[0.06] bg-base-900/95 backdrop-blur-xl transition-transform duration-300 lg:static lg:translate-x-0 lg:bg-base-900/60 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-dark shadow-glow">
              <Boxes size={17} className="text-white" />
            </div>
            <span className="font-display text-[15px] font-semibold tracking-tight text-white">
              Marketplace<span className="text-accent-light"> AI</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="mt-2 flex flex-col gap-1 px-3">
          <p className="px-3 pb-2 pt-3 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
            Workspace
          </p>
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onClose}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-accent/15 text-white shadow-glow'
                    : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-accent-light" />
                  )}
                  <Icon size={18} className={isActive ? 'text-accent-light' : 'text-slate-500 group-hover:text-slate-300'} />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-4 left-3 right-3">
          <div className="glass-card p-4">
            <p className="text-xs font-semibold text-slate-200">Pro Plan</p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
              Unlimited AI generations across all marketplaces.
            </p>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-accent to-mint" />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">680 / 1000 credits used</p>
          </div>
        </div>
      </aside>
    </>
  )
}
