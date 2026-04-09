import { formatCurrency, tierForScore } from '../utils/format'

export default function ScoreCard({ totals, onReset, onToggleSound, soundEnabled }) {
  const tier = tierForScore(totals.total)
  const badge =
    tier === 'green' ? 'text-emerald-600' : tier === 'yellow' ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="font-semibold">Breakdown</div>
        <div className={`text-sm font-medium ${badge}`}>
          {tier === 'green' ? 'High' : tier === 'yellow' ? 'Medium' : 'Low'}
        </div>
      </div>
      <div className="space-y-2 text-sm">
        <div className="flex justify-between"><span>Eduport</span><span>{formatCurrency(totals.eduport)}</span></div>
        <div className="flex justify-between"><span>Calls</span><span>{formatCurrency(totals.calls)}</span></div>
        <div className="flex justify-between"><span>Study</span><span>{formatCurrency(totals.study)}</span></div>
        <div className="flex justify-between"><span>Interviews</span><span>{formatCurrency(totals.interviews)}</span></div>
        <div className="border-t border-slate-200 dark:border-slate-700 my-2" />
        <div className="flex justify-between font-semibold text-base">
          <span>Total</span><span>{formatCurrency(totals.total)}</span>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="btn-muted" onClick={onToggleSound}>{soundEnabled ? 'Sound: On' : 'Sound: Off'}</button>
        <div className="flex-1" />
        <button className="btn-primary" onClick={onReset}>Reset Day</button>
      </div>
    </div>
  )
}
