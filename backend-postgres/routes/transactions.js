/**
 * routes/transactions.js — List / create / delete transactions in PostgreSQL.
 * All routes require JWT. Response shape matches the Mongo API.
 */
import { Router } from 'express'
import { prisma } from '../lib/prisma.js'
import { toPublicTransaction } from '../lib/serialize.js'
import auth from '../middleware/auth.js'
import { buildSummary } from '../utils/summary.js'

const router = Router()

router.use(auth)

router.get('/', async (req, res, next) => {
  try {
    const rows = await prisma.transaction.findMany({
      where: { userId: req.userId },
      orderBy: [{ date: 'desc' }, { createdAt: 'desc' }],
    })
    const transactions = rows.map(toPublicTransaction)
    res.json({ transactions, summary: buildSummary(transactions) })
  } catch (err) {
    next(err)
  }
})

router.post('/', async (req, res, next) => {
  try {
    const { type, amount, category, description, date } = req.body

    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Type must be "income" or "expense"' })
    }
    const numericAmount = Number(amount)
    if (!numericAmount || numericAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a number greater than 0' })
    }

    const row = await prisma.transaction.create({
      data: {
        userId: req.userId,
        type,
        amount: numericAmount,
        category: category?.trim() || 'General',
        description: description?.trim() || '',
        date: date ? new Date(date) : new Date(),
      },
    })

    res.status(201).json({ transaction: toPublicTransaction(row) })
  } catch (err) {
    next(err)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const existing = await prisma.transaction.findFirst({
      where: { id: req.params.id, userId: req.userId },
    })
    if (!existing) {
      return res.status(404).json({ message: 'Transaction not found' })
    }

    await prisma.transaction.delete({ where: { id: existing.id } })
    res.json({ message: 'Deleted', id: req.params.id })
  } catch (err) {
    next(err)
  }
})

export default router
