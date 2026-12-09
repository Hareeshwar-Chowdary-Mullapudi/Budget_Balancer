/**
 * lib/serialize.js — Shape DB rows like the old Mongo API responses.
 * Frontend expects id/_id, user fields without password, amount as number.
 */

/** Public user JSON (never include password). */
export function toPublicUser(user) {
  if (!user) return null
  return {
    id: user.id,
    _id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  }
}

/** Transaction JSON with numeric amount (Prisma Decimal → number). */
export function toPublicTransaction(tx) {
  if (!tx) return null
  return {
    id: tx.id,
    _id: tx.id,
    user: tx.userId,
    type: tx.type,
    amount: Number(tx.amount),
    category: tx.category,
    description: tx.description,
    date: tx.date,
    createdAt: tx.createdAt,
    updatedAt: tx.updatedAt,
  }
}
