import type { CashGapInput, CashGapResult, DayForecast } from './types'

export function generateId(): string {
  return Math.random().toString(36).slice(2, 9)
}

export function calculateCashGap(input: CashGapInput): CashGapResult {
  const today = new Date()
  const currentDay = today.getDate()

  const forecast: DayForecast[] = []
  let balance = input.currentBalance
  let minBalance = balance
  let minBalanceDay = currentDay
  const gapDays: number[] = []

  for (let i = 0; i < 30; i++) {
    const targetDate = new Date(today)
    targetDate.setDate(today.getDate() + i)
    const day = targetDate.getDate()
    const events: string[] = []

    for (const expense of input.expenses) {
      if (expense.dayOfMonth === day) {
        balance -= expense.amount
        events.push(`-${formatMoney(expense.amount)} ${expense.name}`)
      }
    }

    for (const income of input.incomes) {
      if (income.dayOfMonth === day) {
        balance += income.amount
        events.push(`+${formatMoney(income.amount)} ${income.name}`)
      }
    }

    if (balance < minBalance) {
      minBalance = balance
      minBalanceDay = day
    }

    if (balance < 0) {
      gapDays.push(day)
    }

    forecast.push({
      day,
      date: targetDate.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
      balance,
      events,
    })
  }

  const futureMinBalance = Math.min(...forecast.map(f => f.balance))
  const safeToWithdraw = Math.max(0, input.currentBalance - Math.abs(Math.min(0, futureMinBalance)) - input.currentBalance * 0.1)

  return {
    forecast,
    hasGap: gapDays.length > 0,
    gapDays,
    minBalance,
    minBalanceDay,
    safeToWithdraw: Math.max(0, Math.floor(safeToWithdraw)),
  }
}

export function formatMoney(amount: number): string {
  return new Intl.NumberFormat('ru-RU', {
    style: 'decimal',
    maximumFractionDigits: 0,
  }).format(amount) + ' \u20BD'
}

export function formatMoneyShort(amount: number): string {
  if (Math.abs(amount) >= 1_000_000) {
    return (amount / 1_000_000).toFixed(1) + 'M'
  }
  if (Math.abs(amount) >= 1_000) {
    return (amount / 1_000).toFixed(0) + 'K'
  }
  return amount.toString()
}
