export default function StatCard({ label, value, delta, deltaPositive = true, icon: Icon, accent = 'accent' }) {
  const accentMap = {
    accent: 'from-accent/25 to-accent/0 text-accent-light',
    mint: 'from-mint/25 to-mint/0 text-mint',
    amber: 'from-amber/25 to-amber/0 text-amber',
    cyan: 'from-cyan/25 to-cyan/0 text-cyan',
  }

  return (
    <div className="glass-card group relative overflow-hidden p-5 transition-transform duration-300 hover:-translate-y-0.5">
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br opacity-70 blur-2xl ${accentMap[accent]}`} />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{label}</p>
          <p className="mt-2 font-display text-2xl font-semibold text-white">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.05] ${accentMap[accent].split(' ')[2]}`}>
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="relative mt-3 flex items-center gap-1.5 text-xs font-medium">
        <span className={deltaPositive ? 'text-mint' : 'text-rose'}>{delta}</span>
        <span className="text-slate-500">vs last 30 days</span>
      </div>
    </div>
  )
}
