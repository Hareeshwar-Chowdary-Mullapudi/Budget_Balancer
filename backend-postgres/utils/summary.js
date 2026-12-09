/**
 * utils/summary.js — Monthly income / expense / savings from transactions.
 * Same contract as the Mongo backend so the React app needs no changes.
 */

function isSameMonth(date, referenceDate) {
  const d = new Date(date)
  return (
    d.getFullYear() === referenceDate.getFullYear() &&
    d.getMonth() === referenceDate.getMonth()
  )
}

/**
 * @param {Array<{ type: string, amount: number, date: Date|string }>} transactions
 * @param {Date} [referenceDate]
 */
export function buildSummary(transactions, referenceDate = new Date()) {
  const monthTx = transactions.filter((t) => isSameMonth(t.date, referenceDate))

  const income = monthTx
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0)
  const expense = monthTx
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0)

  return {
    income,
    expense,
    savings: income - expense,
    count: transactions.length,
    monthCount: monthTx.length,
    monthLabel: referenceDate.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    }),
  }
}
