# AGENTS.md

Finsight-HK is a npm-workspaces monorepo: `backend/` (Express + TypeScript API) and
`frontend/` (React + Vite + TypeScript + Tailwind CSS v4 dashboard). See `README.md`
for the full setup, scripts, and API reference.

## Cursor Cloud specific instructions

Dependencies are installed automatically by the environment update script (`npm install`
at the repo root), so you normally do not need to install anything before starting work.

Services and how to run them (standard scripts live in the root `package.json` and each
workspace's `package.json`; prefer those over ad-hoc commands):

| Service  | Dev command                       | URL / port              | Notes |
| -------- | --------------------------------- | ----------------------- | ----- |
| backend  | `npm run dev:backend`             | http://localhost:4000   | Express API, `tsx watch` hot-reload |
| frontend | `npm run dev:frontend`            | http://localhost:5173   | Vite dev server |
| both     | `npm run dev`                     | 5173 (UI) + 4000 (API)  | Runs both in parallel via `npm-run-all` |

Lint / test / build (root runs both workspaces; append `--workspace backend|frontend`
to scope): `npm run lint`, `npm run test` (Vitest), `npm run build`.

Non-obvious caveats:

- The frontend talks to the backend through Vite's dev proxy: requests to `/api/*` on
  :5173 are forwarded to the backend on :4000 (configured in `frontend/vite.config.ts`).
  When testing the UI, start the backend too, or `/api` calls will fail. Override the
  target with the `BACKEND_URL` env var if the backend runs elsewhere.
- The backend uses an **in-memory data store** (`backend/src/store.ts`). There is no
  database. Any budget entries created via `POST /api/budgets` are lost whenever the
  backend restarts (including on `tsx watch` reloads when you edit backend files), and
  the seed data resets. This is expected — do not treat it as a bug.
- Contract detail worth preserving: `POST /api/budgets` intentionally returns the full
  updated `{ entries, summary }` (plus the created `entry`), because the frontend
  replaces its table state directly from that response. If a future change makes POST
  return only the single entry, the dashboard table will crash on `entries.map(...)`.
