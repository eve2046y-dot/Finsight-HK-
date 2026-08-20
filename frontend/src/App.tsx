import { useCallback, useEffect, useState } from 'react';
import {
  createBudget,
  fetchBudgets,
  fetchKpis,
  fetchRevenue,
} from './api/client.ts';
import type {
  BudgetsResponse,
  Kpi,
  MonthlyPoint,
  NewBudgetInput,
} from './api/types.ts';
import { KpiCard } from './components/KpiCard.tsx';
import { RevenueChart } from './components/RevenueChart.tsx';
import { BudgetTable } from './components/BudgetTable.tsx';
import { BudgetForm } from './components/BudgetForm.tsx';

export default function App() {
  const [kpis, setKpis] = useState<Kpi[]>([]);
  const [revenue, setRevenue] = useState<MonthlyPoint[]>([]);
  const [budgets, setBudgets] = useState<BudgetsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [k, r, b] = await Promise.all([
        fetchKpis(),
        fetchRevenue(),
        fetchBudgets(),
      ]);
      setKpis(k);
      setRevenue(r);
      setBudgets(b);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const handleCreate = useCallback(async (input: NewBudgetInput) => {
    const updated = await createBudget(input);
    setBudgets(updated);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/60 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight">
              Finsight <span className="text-emerald-400">HK</span>
            </h1>
            <p className="text-sm text-slate-400">Financial Dashboard &amp; EPM</p>
          </div>
          <button
            onClick={() => void load()}
            className="rounded-md border border-slate-600 px-3 py-1.5 text-sm text-slate-200 hover:border-emerald-400 hover:text-emerald-300"
          >
            Refresh
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {error && (
          <div className="rounded-lg border border-rose-500/50 bg-rose-500/10 px-4 py-3 text-rose-300">
            {error}
          </div>
        )}

        {loading && !budgets ? (
          <p className="text-slate-400">Loading dashboard{'\u2026'}</p>
        ) : (
          <>
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {kpis.map((kpi) => (
                <KpiCard key={kpi.id} kpi={kpi} />
              ))}
            </section>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="lg:col-span-2">
                <RevenueChart data={revenue} />
              </div>
              <div>
                <BudgetForm onCreate={handleCreate} />
              </div>
            </section>

            {budgets && (
              <section>
                <BudgetTable entries={budgets.entries} summary={budgets.summary} />
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}
