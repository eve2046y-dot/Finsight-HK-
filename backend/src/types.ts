export type Trend = 'up' | 'down' | 'flat';

export interface Kpi {
  id: string;
  label: string;
  value: number;
  unit: string;
  deltaPct: number;
  trend: Trend;
}

export interface MonthlyPoint {
  month: string;
  revenue: number;
  expenses: number;
}

export interface BudgetEntry {
  id: string;
  department: string;
  category: string;
  fiscalYear: number;
  budget: number;
  actual: number;
  currency: string;
  createdAt: string;
}

export interface NewBudgetEntry {
  department: string;
  category: string;
  fiscalYear: number;
  budget: number;
  actual: number;
  currency?: string;
}

export interface BudgetSummary {
  currency: string;
  totalBudget: number;
  totalActual: number;
  variance: number;
  variancePct: number;
  entryCount: number;
}
