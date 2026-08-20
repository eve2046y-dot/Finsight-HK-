import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { KpiCard } from './KpiCard.tsx';
import type { Kpi } from '../api/types.ts';

const kpi: Kpi = {
  id: 'revenue',
  label: 'Total Revenue (YTD)',
  value: 28_050_000,
  unit: 'HKD',
  deltaPct: 12.4,
  trend: 'up',
};

describe('KpiCard', () => {
  it('renders the label and delta', () => {
    render(<KpiCard kpi={kpi} />);
    expect(screen.getByText('Total Revenue (YTD)')).toBeInTheDocument();
    expect(screen.getByText(/\+12\.4%/)).toBeInTheDocument();
  });

  it('renders a percentage KPI without currency formatting', () => {
    render(
      <KpiCard
        kpi={{ ...kpi, id: 'margin', label: 'Net Margin', value: 34.2, unit: '%' }}
      />,
    );
    expect(screen.getByText('34.2%')).toBeInTheDocument();
  });
});
