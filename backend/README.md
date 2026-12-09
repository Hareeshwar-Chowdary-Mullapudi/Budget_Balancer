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
