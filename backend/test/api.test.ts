import { describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';

const app = createApp();

describe('Finsight API', () => {
  it('reports health', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('returns KPIs', async () => {
    const res = await request(app).get('/api/kpis');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
    expect(res.body[0]).toHaveProperty('label');
    expect(res.body[0]).toHaveProperty('value');
  });

  it('returns monthly revenue series', async () => {
    const res = await request(app).get('/api/revenue');
    expect(res.status).toBe(200);
    expect(res.body[0]).toHaveProperty('month');
    expect(res.body[0]).toHaveProperty('revenue');
    expect(res.body[0]).toHaveProperty('expenses');
  });

  it('lists budgets with a summary', async () => {
    const res = await request(app).get('/api/budgets');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.entries)).toBe(true);
    expect(res.body.summary).toHaveProperty('totalBudget');
    expect(res.body.summary).toHaveProperty('variance');
  });

  it('creates a new budget entry', async () => {
    const payload = {
      department: 'Finance',
      category: 'Audit',
      fiscalYear: 2026,
      budget: 500000,
      actual: 420000,
    };
    const res = await request(app).post('/api/budgets').send(payload);
    expect(res.status).toBe(201);
    expect(res.body.entry).toMatchObject({
      department: 'Finance',
      category: 'Audit',
      currency: 'HKD',
    });
    expect(res.body.entry.id).toBeTruthy();
    // POST must return the full updated list so the client can render the table
    expect(Array.isArray(res.body.entries)).toBe(true);
    expect(res.body.entries.some((e: { id: string }) => e.id === res.body.entry.id)).toBe(true);
    expect(res.body.summary.entryCount).toBe(res.body.entries.length);
  });

  it('rejects an invalid budget entry', async () => {
    const res = await request(app)
      .post('/api/budgets')
      .send({ department: '', category: '', fiscalYear: 1900, budget: -1, actual: -1 });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeTruthy();
  });
});
