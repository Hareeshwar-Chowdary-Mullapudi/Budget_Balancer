# BudgetWise API

Express REST API backed by **PostgreSQL** (Prisma). Same routes the React app expects.

## Stack

- Express 5
- PostgreSQL via Prisma
- JWT + bcrypt
- Groq AI chat (optional)

## Prerequisites

1. Node.js 18+
2. PostgreSQL (local or cloud URL like Neon / Supabase / Railway)

Create an empty database locally if needed:

```sql
CREATE DATABASE budget_wise;
```

## Setup

```bash
cd backend
npm install
cp .env.example .env
# edit DATABASE_URL, DIRECT_URL, and JWT_SECRET
npx prisma migrate deploy
npm run dev
```

API: **http://localhost:5000**  
Health: `GET /api/health` → `{ "status": "ok", "database": "postgresql" }`

### Database URLs

```env
# Local — both can be the same
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@127.0.0.1:5432/budget_wise?schema=public
DIRECT_URL=postgresql://postgres:YOUR_PASSWORD@127.0.0.1:5432/budget_wise?schema=public

# Supabase — pooler for the app, direct host for migrations
DATABASE_URL=postgresql://postgres.PROJECT:PASSWORD@aws-0-REGION.pooler.supabase.com:6543/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres:PASSWORD@db.PROJECT.supabase.co:5432/postgres
```

`DIRECT_URL` must be the **direct** Postgres host (`db.*.supabase.co:5432`), not the pooler (`:6543`). Migrations hang or fail on PgBouncer.

### Deploy on Render

- **Root Directory:** `backend`
- **Build Command:** `npm ci --include=dev && npm run build`  
  (**Important:** remove any `prisma migrate deploy` from the dashboard — that override is what fails the build.)
- **Start Command:** `npm start`
- Env vars: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `CLIENT_ORIGIN` (+ optional `GROQ_API_KEY`)

**Why migrate fails on Render**
- `db.<ref>.supabase.co:5432` is often IPv6-only → Render gets `P1001 Can't reach database server`
- Pooler `:6543` is IPv4 but hangs / breaks Prisma DDL

Schema is already on Supabase. Do not migrate during build. For future schema changes, run `npm run release` from your machine (or use Supabase’s session-mode pooler URI as `DIRECT_URL` only if it works for you).

Suggested env on Render:
```text
DATABASE_URL = transaction pooler :6543  (postgres.PROJECT:...@...pooler.supabase.com:6543/postgres?pgbouncer=true)
DIRECT_URL   = same as DATABASE_URL for runtime (Prisma requires the env var; migrations are not run on Render)
```

## Scripts

| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Start API with watch + `--use-system-ca` |
| `npm start` | Production start |
| `npm run build` | `prisma generate` + `migrate deploy` (Render) |
| `npm run db:push` | Sync schema without migration files |
| `npm run db:migrate` | Create/apply named migrations (local) |
| `npm run db:studio` | Open Prisma Studio GUI |

## API

| Method | Path | Auth |
| ------ | ---- | ---- |
| GET | `/api/health` | No |
| POST | `/api/auth/signup` | No |
| POST | `/api/auth/login` | No |
| GET | `/api/auth/me` | Yes |
| GET | `/api/transactions` | Yes |
| POST | `/api/transactions` | Yes |
| DELETE | `/api/transactions/:id` | Yes |
| POST | `/api/advice/chat` | Yes |

## Schema

- `users` — id (UUID), name, email, password hash, timestamps  
- `transactions` — id (UUID), user_id FK, type enum, amount, category, description, date  

Prisma schema: `prisma/schema.prisma`
