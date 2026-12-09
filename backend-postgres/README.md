# BudgetWise API — PostgreSQL edition

Drop-in replacement for `backend/` (MongoDB). Same REST routes and response shape,
so `my-react-app` needs **no frontend changes** — just run this server instead.

## Stack

- Express 5
- **PostgreSQL** via **Prisma**
- JWT + bcrypt (same as Mongo backend)
- Groq AI chat (optional)

## Prerequisites

1. Node.js 18+
2. PostgreSQL running locally (or a cloud URL like Neon / Supabase / Railway)

Create an empty database, e.g.:

```sql
CREATE DATABASE budget_wise;
```

## Setup

```bash
cd backend-postgres
npm install
cp .env.example .env
# edit DATABASE_URL and JWT_SECRET
npx prisma db push
npm run dev
```

API: **http://localhost:5000**  
Health: `GET /api/health` → `{ "status": "ok", "database": "postgresql" }`

### `DATABASE_URL` examples

```env
# Local
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@127.0.0.1:5432/budget_wise?schema=public

# Neon / Supabase-style
DATABASE_URL=postgresql://user:pass@host/dbname?sslmode=require
```

## Scripts

| Command | Purpose |
| ------- | ------- |
| `npm run dev` | Start API with watch + `--use-system-ca` |
| `npm start` | Production start |
| `npm run db:push` | Sync Prisma schema to DB (no migration files) |
| `npm run db:migrate` | Create/apply named migrations |
| `npm run db:studio` | Open Prisma Studio GUI |

## API (same as Mongo backend)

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

## Switch from Mongo

1. Stop `backend/` (Mongo).
2. Start `backend-postgres/` on port **5000**.
3. Keep frontend `VITE_API_URL` empty (Vite still proxies `/api` → `:5000`).
4. Sign up again — this is a **new empty database** (data is not auto-migrated from Mongo).

## Schema

- `users` — id (UUID), name, email, password hash, timestamps  
- `transactions` — id (UUID), user_id FK, type enum, amount, category, description, date  

Prisma schema: `prisma/schema.prisma`
