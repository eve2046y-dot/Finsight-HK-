import type { BudgetEntry, BudgetSummary } from '../api/types.ts';
import { formatCurrency, formatPct } from '../format.ts';

function varianceClass(budget: number, actual: number): string {
  return actual <= budget ? 'text-emerald-400' : 'text-rose-400';
}

export function BudgetTable({
  entries,
  summary,
}: {
  entries: BudgetEntry[];
  summary: BudgetSummary;
}) {
  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-5 shadow-lg">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-100">Budget vs Actual (EPM)</h2>
        <p className="text-sm text-slate-400">
          Variance:{' '}
          <span className={summary.variance >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
            {formatCurrency(summary.variance, summary.currency)} ({formatPct(summary.variancePct)})
          </span>
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wide text-slate-400">
            <tr className="border-b border-slate-700">
              <th className="px-3 py-2">Department</th>
              <th className="px-3 py-2">Category</th>
              <th className="px-3 py-2">FY</th>
              <th className="px-3 py-2 text-right">Budget</th>
              <th className="px-3 py-2 text-right">Actual</th>
              <th className="px-3 py-2 text-right">Variance</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((e) => (
              <tr key={e.id} className="border-b border-slate-800 hover:bg-slate-700/30">
                <td className="px-3 py-2 font-medium text-slate-100">{e.department}</td>
                <td className="px-3 py-2 text-slate-300">{e.category}</td>
                <td className="px-3 py-2 text-slate-400">{e.fiscalYear}</td>
                <td className="px-3 py-2 text-right text-slate-200">
                  {formatCurrency(e.budget, e.currency)}
                </td>
                <td className="px-3 py-2 text-right text-slate-200">
                  {formatCurrency(e.actual, e.currency)}
                </td>
                <td className={`px-3 py-2 text-right font-medium ${varianceClass(e.budget, e.actual)}`}>
                  {formatCurrency(e.budget - e.actual, e.currency)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
