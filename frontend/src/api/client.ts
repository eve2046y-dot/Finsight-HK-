import type {
  BudgetsResponse,
  Kpi,
  MonthlyPoint,
  NewBudgetInput,
} from './types.ts';

const BASE = '/api';

async function getJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export function fetchKpis(): Promise<Kpi[]> {
  return getJson<Kpi[]>('/kpis');
}

export function fetchRevenue(): Promise<MonthlyPoint[]> {
  return getJson<MonthlyPoint[]>('/revenue');
}

export function fetchBudgets(): Promise<BudgetsResponse> {
  return getJson<BudgetsResponse>('/budgets');
}

export async function createBudget(input: NewBudgetInput): Promise<BudgetsResponse> {
  const res = await fetch(`${BASE}/budgets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  const body = await res.json();
  if (!res.ok) {
    throw new Error(body?.error ?? `Request failed: ${res.status}`);
  }
  return body as BudgetsResponse;
}
