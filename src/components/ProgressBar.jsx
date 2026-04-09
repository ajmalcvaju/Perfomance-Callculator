export default function ProgressBar({ total, goal }) {
  const pct = Math.max(0, Math.min(100, Math.round((total / goal) * 100)))
  const tier = total >= 4000 ? 'emerald' : total >= 2500 ? 'yellow' : total >= 1500 ? 'red' : 'slate'
  const barClass =
    tier === 'emerald' ? 'from-emerald-500 to-sky-500' :
    tier === 'yellow' ? 'from-yellow-500 to-orange-500' :
    tier === 'red' ? 'from-red-500 to-pink-500' : 'from-slate-400 to-slate-500'

  return (
    <div className="space-y-3">
      <div className="flex justify-between text-sm">
        <span>Progress to {goal}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${barClass} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center gap-4 mt-4">
        <div className={`conic ${tier === 'slate' ? '' : ''} ${document.documentElement.classList.contains('dark') ? 'dark' : ''}`} style={{ ['--p']: `${pct}%` }} />
        <div className="text-sm opacity-80">
          <div><span className="font-medium">{pct}%</span> of target</div>
          <div>Remaining: {Math.max(0, goal - total)}</div>
        </div>
      </div>
    </div>
  )
}
