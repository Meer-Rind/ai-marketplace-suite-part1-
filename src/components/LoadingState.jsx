import { Loader2 } from 'lucide-react'

export function InlineLoader({ label = 'Generating with AI…' }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16">
      <Loader2 size={20} className="animate-spin text-accent-light" />
      <span className="text-sm font-medium text-slate-400">{label}</span>
    </div>
  )
}

export function ResultSkeleton() {
  return (
    <div className="space-y-4">
      <div className="skeleton h-6 w-2/3" />
      <div className="skeleton h-4 w-full" />
      <div className="skeleton h-4 w-5/6" />
      <div className="grid grid-cols-3 gap-3">
        <div className="skeleton h-20" />
        <div className="skeleton h-20" />
        <div className="skeleton h-20" />
      </div>
    </div>
  )
}
