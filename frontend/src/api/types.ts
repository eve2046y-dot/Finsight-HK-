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

export interface BudgetSummary {
  currency: string;
  totalBudget: number;
  totalActual: number;
  variance: number;
  variancePct: number;
  entryCount: number;
}

export interface BudgetsResponse {
  entries: BudgetEntry[];
  summary: BudgetSummary;
}

export interface NewBudgetInput {
  department: string;
  category: string;
  fiscalYear: number;
  budget: number;
  actual: number;
}
