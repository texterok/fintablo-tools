export interface Expense {
  id: string
  name: string
  amount: number
  dayOfMonth: number
}

export interface Income {
  id: string
  name: string
  amount: number
  dayOfMonth: number
}

export interface CashGapInput {
  currentBalance: number
  expenses: Expense[]
  incomes: Income[]
}

export interface DayForecast {
  day: number
  date: string
  balance: number
  events: string[]
}

export interface CashGapResult {
  forecast: DayForecast[]
  hasGap: boolean
  gapDays: number[]
  minBalance: number
  minBalanceDay: number
  safeToWithdraw: number
}

export interface ScenarioParam {
  id: string
  name: string
  monthlyAmount: number
  isExpense: boolean
}

export interface ScenarioChange {
  paramId: string
  changePercent: number
}

export type Page = 'landing' | 'cash-gap' | 'scenario'
