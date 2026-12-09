/**
 * server.js — BudgetWise API entry (PostgreSQL + Prisma).
 * Same routes/ports as backend/ so the React app can switch by pointing at this server.
 */
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { prisma } from './lib/prisma.js'

import authRoutes from './routes/auth.js'
import transactionRoutes from './routes/transactions.js'
import adviceRoutes from './routes/advice.js'

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(/,|\|\|/)
      .map((o) => o.trim().replace(/\/$/, ''))
      .filter(Boolean)
  : null

const app = express()

if (allowedOrigins?.length) {
  app.use(cors({ origin: allowedOrigins, credentials: true }))
} else {
  app.use(cors())
}
app.use(express.json())

app.get('/api/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`
    res.json({ status: 'ok', database: 'postgresql' })
  } catch {
    res.status(503).json({ status: 'degraded', database: 'postgresql' })
  }
})

app.use('/api/auth', authRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/advice', adviceRoutes)

app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ message: err.message || 'Server error' })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, async () => {
  console.log(`API (PostgreSQL) running on port ${PORT}`)
  if (process.env.GROQ_API_KEY) {
    console.log('Groq AI: configured')
  } else {
    console.log('Groq AI: GROQ_API_KEY missing in .env')
  }

  try {
    await prisma.$connect()
    console.log('Connected to PostgreSQL')
  } catch (err) {
    console.error('Failed to connect to PostgreSQL:', err.message)
  }
})
