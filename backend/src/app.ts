import cors from 'cors';
import express, { type Request, type Response } from 'express';
import {
  addBudget,
  getBudgetSummary,
  getKpis,
  getMonthly,
  listBudgets,
  ValidationError,
} from './store.js';
import type { NewBudgetEntry } from './types.js';

export function createApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', service: 'finsight-backend', time: new Date().toISOString() });
  });

  app.get('/api/kpis', (_req: Request, res: Response) => {
    res.json(getKpis());
  });

  app.get('/api/revenue', (_req: Request, res: Response) => {
    res.json(getMonthly());
  });

  app.get('/api/budgets', (_req: Request, res: Response) => {
    res.json({ entries: listBudgets(), summary: getBudgetSummary() });
  });

  app.post('/api/budgets', (req: Request, res: Response) => {
    try {
      const entry = addBudget(req.body as NewBudgetEntry);
      res.status(201).json({
        entry,
        entries: listBudgets(),
        summary: getBudgetSummary(),
      });
    } catch (err) {
      if (err instanceof ValidationError) {
        res.status(400).json({ error: err.message });
        return;
      }
      res.status(500).json({ error: 'Internal server error' });
    }
  });

  return app;
}
