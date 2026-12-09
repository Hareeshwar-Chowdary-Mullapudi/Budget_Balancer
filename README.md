# BudgetWise

A full-stack budget tracker. Sign up, log income and expenses, see **monthly** totals, and chat with an AI coach about your spending.

> **Architecture:** see [ARCHITECTURE.md](./ARCHITECTURE.md) for request flows, folder map, and interview talking points.

- **Frontend:** React 19 + Vite + React Router
- **Backend:** Node.js + Express 5 REST API
- **Database:** PostgreSQL (Prisma)
- **Auth:** Email/password (bcrypt + JWT)
- **AI:** Groq (optional)

## Features

- Monthly income, expenses, and savings on the dashboard
- Add / delete transactions with category, description, and date
- Transaction history (last 10) + full list with filters (this month, all time, income/expense)
- AI budget chat using your real monthly numbers

## Project structure

```
budgetWise/
├── backend/         # Express API + PostgreSQL (Prisma)
└── my-react-app/    # React SPA
```

## Prerequisites

- Node.js 18+
- PostgreSQL (local or cloud: Supabase, Neon, Railway, etc.)

## Setup & run

### Backend

```bash
cd backend
npm install
cp .env.example .env    # edit DATABASE_URL, DIRECT_URL, JWT_SECRET
npx prisma migrate deploy
npm run dev             # http://localhost:5000
```

| Variable | Description |
| -------- | ----------- |
| `DATABASE_URL` | PostgreSQL URL (app; Supabase pooler OK) |
| `DIRECT_URL` | Direct Postgres URL for migrations (not the pooler) |
| `JWT_SECRET` | Secret for signing JWTs (required in production) |
| `CLIENT_ORIGIN` | Frontend URL for CORS (comma-separated if multiple) |
| `GROQ_API_KEY` | Groq API key for AI chat (optional) |
| `GROQ_MODEL` | Groq model ID (default: `openai/gpt-oss-120b`) |

### Frontend

```bash
cd my-react-app
npm install
cp .env.example .env
npm run dev             # http://localhost:5173
```

Vite proxies `/api` to `http://localhost:5000` when `VITE_API_URL` is empty.

## Production

**Backend (e.g. Render):** Root `backend`, build `npm ci --include=dev && npm run build`, start `npm start`. Set `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `CLIENT_ORIGIN`, and `GROQ_API_KEY`. On Supabase, use the pooler for `DATABASE_URL` and `db.<project>.supabase.co:5432` for `DIRECT_URL`.

**Frontend:** Set `VITE_API_URL` to your deployed API origin (no `/api` suffix). Build with `npm run build` and deploy `dist/`.

## API

Protected routes need `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Current user |
| GET | `/api/transactions` | List + monthly summary |
| POST | `/api/transactions` | Add transaction |
| DELETE | `/api/transactions/:id` | Delete transaction |
| POST | `/api/advice/chat` | AI budget chat |
| GET | `/api/health` | Health check |

## Security

- **Never commit `.env` files** — they are gitignored.
- Use `.env.example` as a template only.
- Rotate API keys if they were ever shared or committed.
