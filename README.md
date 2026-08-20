# Finsight-HK

A financial dashboard and Enterprise Performance Management (EPM) app for Hong Kong.

Finsight-HK is a TypeScript monorepo with two workspaces:

- `backend/` — an Express + TypeScript REST API that serves KPIs, a monthly revenue/expense series, and budget-vs-actual (EPM) data. Data is held in an in-memory store (no database required for local development).
- `frontend/` — a React + Vite + TypeScript single-page app (styled with Tailwind CSS v4, charts via Recharts) that renders the dashboard and lets you add budget plans.

## Prerequisites

- Node.js `>= 20` (this repo is developed and tested on Node 22; see `.nvmrc`)
- npm `>= 10`

## Setup

Install all workspace dependencies from the repository root:

```bash
npm install
```

## Running in development

Start both the backend API and the frontend dev server together:

```bash
npm run dev
```

- Frontend (Vite dev server): http://localhost:5173
- Backend (Express API): http://localhost:4000

The Vite dev server proxies `/api/*` requests to the backend (see `frontend/vite.config.ts`), so the browser only needs the frontend URL.

You can also run a single service:

```bash
npm run dev:backend    # API only, on :4000
npm run dev:frontend   # UI only, on :5173 (expects the API on :4000)
```

## Scripts

Run from the repository root (each also works per-workspace with `--workspace backend|frontend`):

| Command         | Description                                        |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Run backend + frontend together in watch mode      |
| `npm run lint`  | ESLint for both workspaces                          |
| `npm run test`  | Vitest unit/integration tests for both workspaces  |
| `npm run build` | Type-check + production build for both workspaces   |

## API overview

| Method | Path            | Description                                             |
| ------ | --------------- | ------------------------------------------------------- |
| GET    | `/api/health`   | Health check                                            |
| GET    | `/api/kpis`     | Year-to-date KPI cards (revenue, expenses, profit, margin) |
| GET    | `/api/revenue`  | Monthly revenue vs expenses series                      |
| GET    | `/api/budgets`  | Budget-vs-actual entries plus a variance summary        |
| POST   | `/api/budgets`  | Create a budget plan; returns the updated list + summary |

## Project layout

```
finsight-hk/
├── backend/          # Express + TypeScript API
│   ├── src/          # app, routes, in-memory store, types
│   └── test/         # Vitest + supertest API tests
├── frontend/         # React + Vite + TS + Tailwind dashboard
│   └── src/          # components, API client, formatting helpers
└── package.json      # npm workspaces + root scripts
```
