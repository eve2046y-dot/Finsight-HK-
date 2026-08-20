import { useState } from 'react';
import type { NewBudgetInput } from '../api/types.ts';

const empty: NewBudgetInput = {
  department: '',
  category: '',
  fiscalYear: new Date().getFullYear(),
  budget: 0,
  actual: 0,
};

export function BudgetForm({
  onCreate,
}: {
  onCreate: (input: NewBudgetInput) => Promise<void>;
}) {
  const [form, setForm] = useState<NewBudgetInput>(empty);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof NewBudgetInput>(key: K, value: NewBudgetInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onCreate(form);
      setForm(empty);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create entry');
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    'w-full rounded-md border border-slate-600 bg-slate-900/60 px-3 py-2 text-sm text-slate-100 outline-none focus:border-emerald-400';

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-slate-700/60 bg-slate-800/50 p-5 shadow-lg"
    >
      <h2 className="mb-4 text-lg font-semibold text-slate-100">Add Budget Plan</h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="text-sm text-slate-300">
          Department
          <input
            className={inputClass}
            aria-label="Department"
            value={form.department}
            onChange={(e) => update('department', e.target.value)}
            placeholder="e.g. Sales"
          />
        </label>
        <label className="text-sm text-slate-300">
          Category
          <input
            className={inputClass}
            aria-label="Category"
            value={form.category}
            onChange={(e) => update('category', e.target.value)}
            placeholder="e.g. Marketing"
          />
        </label>
        <label className="text-sm text-slate-300">
          Fiscal Year
          <input
            className={inputClass}
            aria-label="Fiscal Year"
            type="number"
            value={form.fiscalYear}
            onChange={(e) => update('fiscalYear', Number(e.target.value))}
          />
        </label>
        <label className="text-sm text-slate-300">
          Budget (HKD)
          <input
            className={inputClass}
            aria-label="Budget"
            type="number"
            value={form.budget}
            onChange={(e) => update('budget', Number(e.target.value))}
          />
        </label>
        <label className="text-sm text-slate-300 sm:col-span-2">
          Actual (HKD)
          <input
            className={inputClass}
            aria-label="Actual"
            type="number"
            value={form.actual}
            onChange={(e) => update('actual', Number(e.target.value))}
          />
        </label>
      </div>
      {error && <p className="mt-3 text-sm text-rose-400">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="mt-4 w-full rounded-md bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Saving\u2026' : 'Add Plan'}
      </button>
    </form>
  );
}
