export default function ScoreBar({ label, score, max = 100, suffix = '' }) {
  const pct = Math.round((score / max) * 100)
  const color = pct >= 80 ? 'bg-mint' : pct >= 60 ? 'bg-amber' : 'bg-rose'

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-400">{label}</span>
        <span className="font-semibold text-slate-200">
          {score}
          {suffix}
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}

export function SuccessBanner({ message = 'Generated successfully' }) {
  return (
    <div className="mb-5 flex items-center gap-2 rounded-xl border border-mint/20 bg-mint/10 px-4 py-2.5 text-sm font-medium text-mint animate-slide-up">
      <span className="flex h-2 w-2 rounded-full bg-mint animate-pulse-soft" />
      {message}
    </div>
  )
}
