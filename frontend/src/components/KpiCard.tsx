import type { Kpi } from '../api/types.ts';
import { formatCompact, formatPct } from '../format.ts';

const trendColor: Record<Kpi['trend'], string> = {
  up: 'text-emerald-400',
  down: 'text-rose-400',
  flat: 'text-slate-400',
};

const trendArrow: Record<Kpi['trend'], string> = {
  up: '\u2191',
  down: '\u2193',
  flat: '\u2192',
};

export function KpiCard({ kpi }: { kpi: Kpi }) {
  const displayValue =
    kpi.unit === '%'
      ? `${kpi.value.toFixed(1)}%`
      : formatCompact(kpi.value, kpi.unit);

  return (
    <div className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-5 shadow-lg">
      <p className="text-sm font-medium text-slate-400">{kpi.label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-50">{displayValue}</p>
      <p className={`mt-1 text-sm font-medium ${trendColor[kpi.trend]}`}>
        {trendArrow[kpi.trend]} {formatPct(kpi.deltaPct)} vs prior period
      </p>
    </div>
  );
}
