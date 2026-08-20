import { randomUUID } from 'node:crypto';
import type {
  BudgetEntry,
  BudgetSummary,
  Kpi,
  MonthlyPoint,
  NewBudgetEntry,
} from './types.js';

const DEFAULT_CURRENCY = 'HKD';

const monthly: MonthlyPoint[] = [
  { month: 'Jan', revenue: 4_200_000, expenses: 3_100_000 },
  { month: 'Feb', revenue: 3_950_000, expenses: 3_050_000 },
  { month: 'Mar', revenue: 4_600_000, expenses: 3_300_000 },
  { month: 'Apr', revenue: 4_800_000, expenses: 3_450_000 },
  { month: 'May', revenue: 5_100_000, expenses: 3_600_000 },
  { month: 'Jun', revenue: 5_400_000, expenses: 3_700_000 },
];

const budgets: BudgetEntry[] = [
  {
    id: randomUUID(),
    department: 'Sales',
    category: 'Marketing',
    fiscalYear: 2026,
    budget: 1_200_000,
    actual: 1_080_000,
    currency: DEFAULT_CURRENCY,
    createdAt: new Date('2026-01-05T09:00:00Z').toISOString(),
  },
  {
    id: randomUUID(),
    department: 'Engineering',
    category: 'Cloud Infrastructure',
    fiscalYear: 2026,
    budget: 2_400_000,
    actual: 2_560_000,
    currency: DEFAULT_CURRENCY,
    createdAt: new Date('2026-01-08T09:00:00Z').toISOString(),
  },
  {
    id: randomUUID(),
    department: 'Operations',
    category: 'Office & Facilities',
    fiscalYear: 2026,
    budget: 900_000,
    actual: 845_000,
    currency: DEFAULT_CURRENCY,
    createdAt: new Date('2026-01-11T09:00:00Z').toISOString(),
  },
];

function formatHKD(value: number): string {
  return value.toLocaleString('en-HK');
}

export function getMonthly(): MonthlyPoint[] {
  return monthly;
}

export function getKpis(): Kpi[] {
  const totalRevenue = monthly.reduce((sum, m) => sum + m.revenue, 0);
  const totalExpenses = monthly.reduce((sum, m) => sum + m.expenses, 0);
  const netProfit = totalRevenue - totalExpenses;
  const margin = totalRevenue === 0 ? 0 : (netProfit / totalRevenue) * 100;

  return [
    {
      id: 'revenue',
      label: 'Total Revenue (YTD)',
      value: totalRevenue,
      unit: DEFAULT_CURRENCY,
      deltaPct: 12.4,
      trend: 'up',
    },
    {
      id: 'expenses',
      label: 'Total Expenses (YTD)',
      value: totalExpenses,
      unit: DEFAULT_CURRENCY,
      deltaPct: 6.1,
      trend: 'up',
    },
    {
      id: 'net-profit',
      label: 'Net Profit (YTD)',
      value: netProfit,
      unit: DEFAULT_CURRENCY,
      deltaPct: 18.9,
      trend: 'up',
    },
    {
      id: 'margin',
      label: 'Net Margin',
      value: Number(margin.toFixed(1)),
      unit: '%',
      deltaPct: 2.3,
      trend: 'up',
    },
  ];
}

export function listBudgets(): BudgetEntry[] {
  return [...budgets].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getBudgetSummary(): BudgetSummary {
  const totalBudget = budgets.reduce((sum, b) => sum + b.budget, 0);
  const totalActual = budgets.reduce((sum, b) => sum + b.actual, 0);
  const variance = totalBudget - totalActual;
  const variancePct = totalBudget === 0 ? 0 : (variance / totalBudget) * 100;

  return {
    currency: DEFAULT_CURRENCY,
    totalBudget,
    totalActual,
    variance,
    variancePct: Number(variancePct.toFixed(1)),
    entryCount: budgets.length,
  };
}

export class ValidationError extends Error {}

export function addBudget(input: NewBudgetEntry): BudgetEntry {
  const department = (input.department ?? '').trim();
  const category = (input.category ?? '').trim();

  if (!department) {
    throw new ValidationError('department is required');
  }
  if (!category) {
    throw new ValidationError('category is required');
  }
  if (!Number.isFinite(input.fiscalYear) || input.fiscalYear < 2000) {
    throw new ValidationError('fiscalYear must be a valid year');
  }
  if (!Number.isFinite(input.budget) || input.budget < 0) {
    throw new ValidationError('budget must be a non-negative number');
  }
  if (!Number.isFinite(input.actual) || input.actual < 0) {
    throw new ValidationError('actual must be a non-negative number');
  }

  const entry: BudgetEntry = {
    id: randomUUID(),
    department,
    category,
    fiscalYear: Math.trunc(input.fiscalYear),
    budget: input.budget,
    actual: input.actual,
    currency: (input.currency ?? DEFAULT_CURRENCY).trim() || DEFAULT_CURRENCY,
    createdAt: new Date().toISOString(),
  };

  budgets.push(entry);
  return entry;
}

export { DEFAULT_CURRENCY, formatHKD };
