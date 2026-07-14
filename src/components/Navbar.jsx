import { Menu, Search, Bell, ChevronDown } from 'lucide-react'

export default function Navbar({ onMenuClick, title, subtitle }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-white/[0.06] bg-base-950/70 px-4 backdrop-blur-xl lg:px-8">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
      >
        <Menu size={20} />
      </button>

      <div className="hidden lg:block">
        <h1 className="font-display text-[15px] font-semibold text-white">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
      </div>

      <div className="relative ml-auto flex w-full max-w-sm items-center lg:ml-0 lg:mr-auto lg:pl-8">
        <Search size={16} className="pointer-events-none absolute left-3 text-slate-500" />
        <input
          type="text"
          placeholder="Search products, listings, tools…"
          className="input-field !py-2 pl-9 text-sm"
        />
      </div>

      <div className="flex items-center gap-2 lg:gap-3">
        <button className="relative rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white">
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-rose" />
        </button>
        <button className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] py-1.5 pl-1.5 pr-2.5 hover:bg-white/[0.06]">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan to-accent text-xs font-semibold text-white">
            SA
          </div>
          <span className="hidden text-sm font-medium text-slate-300 sm:inline">Sana A.</span>
          <ChevronDown size={14} className="hidden text-slate-500 sm:inline" />
        </button>
      </div>
    </header>
  )
}
