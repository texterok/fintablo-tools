import { useState } from 'react'
import { ArrowLeft, ArrowRight, Plus, Trash2, AlertTriangle, CheckCircle, Wallet, TrendingDown, Banknote, Building2, BarChart3 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import type { Expense, Income, CashGapResult, Page } from '../types'
import { generateId, calculateCashGap, formatMoney } from '../utils'
import { SliderInput } from './SliderInput'
import { PromoBlock } from './PromoBlock'

interface Props {
  onNavigate: (page: Page) => void
  onShowLead: () => void
}

const STEPS = ['Баланс', 'Расходы', 'Поступления', 'Результат']

const defaultExpenses: Expense[] = [
  { id: generateId(), name: 'Зарплата', amount: 500000, dayOfMonth: 5 },
  { id: generateId(), name: 'Аренда', amount: 150000, dayOfMonth: 1 },
  { id: generateId(), name: 'Налоги', amount: 80000, dayOfMonth: 25 },
]

const defaultIncomes: Income[] = [
  { id: generateId(), name: 'Оплата от клиентов', amount: 600000, dayOfMonth: 15 },
  { id: generateId(), name: 'Оплата от клиентов', amount: 400000, dayOfMonth: 28 },
]

export function CashGapCalculator({ onNavigate, onShowLead }: Props) {
  const [step, setStep] = useState(0)
  const [balance, setBalance] = useState(800000)
  const [expenses, setExpenses] = useState<Expense[]>(defaultExpenses)
  const [incomes, setIncomes] = useState<Income[]>(defaultIncomes)
  const [result, setResult] = useState<CashGapResult | null>(null)
  const [direction, setDirection] = useState(1)

  const goNext = () => {
    if (step === 2) {
      const r = calculateCashGap({ currentBalance: balance, expenses, incomes })
      setResult(r)
    }
    setDirection(1)
    setStep(s => Math.min(s + 1, 3))
  }

  const goBack = () => {
    setDirection(-1)
    setStep(s => Math.max(s - 1, 0))
  }

  const addExpense = () => {
    setExpenses(prev => [...prev, { id: generateId(), name: '', amount: 0, dayOfMonth: 1 }])
  }

  const removeExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }

  const updateExpense = (id: string, field: keyof Expense, value: string | number) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, [field]: value } : e))
  }

  const addIncome = () => {
    setIncomes(prev => [...prev, { id: generateId(), name: '', amount: 0, dayOfMonth: 1 }])
  }

  const removeIncome = (id: string) => {
    setIncomes(prev => prev.filter(i => i.id !== id))
  }

  const updateIncome = (id: string, field: keyof Income, value: string | number) => {
    setIncomes(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i))
  }

  const slideVariants = {
    enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
  }

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => onNavigate('landing')}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-brand-900">
              Прогноз кассового разрыва
            </h1>
            <p className="text-xs text-slate-400">Узнайте, хватит ли денег на ближайший месяц</p>
          </div>
        </div>
      </header>

      {/* Step indicator */}
      <div className="max-w-3xl mx-auto px-6 pt-8 pb-2">
        <div className="flex items-center gap-1">
          {STEPS.map((label, i) => (
            <div key={label} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0 transition-all duration-300 ${
                    i < step
                      ? 'bg-brand-500 text-white'
                      : i === step
                        ? 'bg-brand-500 text-white ring-4 ring-brand-100'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {i < step ? <CheckCircle size={16} /> : i + 1}
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${i < step ? 'bg-brand-500' : 'bg-slate-200'}`} />
                )}
              </div>
              <span className={`text-xs font-medium transition-colors ${i <= step ? 'text-brand-500' : 'text-slate-400'}`}>
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.25 }}
          >
            {step === 0 && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-8">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center">
                      <Wallet className="text-accent-600" size={22} />
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-brand-900">Текущий баланс</h2>
                      <p className="text-sm text-slate-500">Сколько денег на всех счетах прямо сейчас?</p>
                    </div>
                  </div>
                  <SliderInput
                    label="Остаток на счетах"
                    value={balance}
                    min={0}
                    max={10000000}
                    step={50000}
                    onChange={setBalance}
                  />
                  <p className="mt-6 text-sm text-slate-400">
                    Суммируйте остатки на всех расчетных счетах и в кассе
                  </p>
                </div>

                {/* Promo: соберите все деньги */}
                <PromoBlock
                  icon={<Building2 className="text-brand-400" size={24} />}
                  title="Соберите все деньги в одном месте"
                  description="Подключите банки и кассы к Финтабло — видите остатки на всех счетах в реальном времени. Не нужно заходить в каждый банк отдельно."
                  href="https://fintablo.ru/features/payment_schedule"
                  linkText="Как это работает"
                  variant="accent"
                />
              </div>
            )}

            {step === 1 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-danger-50 flex items-center justify-center">
                    <TrendingDown className="text-danger-500" size={22} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-brand-900">Регулярные расходы</h2>
                    <p className="text-sm text-slate-500">Зарплата, аренда, налоги, подписки</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {expenses.map(expense => (
                    <div key={expense.id} className="bg-slate-50 rounded-xl p-4">
                      <div className="flex gap-3 items-center mb-3">
                        <input
                          type="text"
                          value={expense.name}
                          onChange={e => updateExpense(expense.id, 'name', e.target.value)}
                          placeholder="Название расхода"
                          className="flex-1 min-w-0 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-brand-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <select
                          value={expense.dayOfMonth}
                          onChange={e => updateExpense(expense.id, 'dayOfMonth', Number(e.target.value))}
                          className="w-28 px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-brand-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                          {Array.from({ length: 28 }, (_, i) => i + 1).map(d => (
                            <option key={d} value={d}>{d}-е число</option>
                          ))}
                        </select>
                        <button
                          onClick={() => removeExpense(expense.id)}
                          className="p-2 text-slate-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <SliderInput
                        label="Сумма"
                        value={expense.amount}
                        min={0}
                        max={3000000}
                        step={10000}
                        onChange={v => updateExpense(expense.id, 'amount', v)}
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={addExpense}
                  className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
                >
                  <Plus size={18} /> Добавить расход
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center">
                    <Banknote className="text-accent-600" size={22} />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-brand-900">Ожидаемые поступления</h2>
                    <p className="text-sm text-slate-500">Оплаты от клиентов, дивиденды</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {incomes.map(income => (
                    <div key={income.id} className="bg-slate-50 rounded-xl p-4">
                      <div className="flex gap-3 items-center mb-3">
                        <input
                          type="text"
                          value={income.name}
                          onChange={e => updateIncome(income.id, 'name', e.target.value)}
                          placeholder="Название поступления"
                          className="flex-1 min-w-0 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-brand-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <select
                          value={income.dayOfMonth}
                          onChange={e => updateIncome(income.id, 'dayOfMonth', Number(e.target.value))}
                          className="w-28 px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-brand-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        >
                          {Array.from({ length: 28 }, (_, i) => i + 1).map(d => (
                            <option key={d} value={d}>{d}-е число</option>
                          ))}
                        </select>
                        <button
                          onClick={() => removeIncome(income.id)}
                          className="p-2 text-slate-400 hover:text-danger-500 hover:bg-danger-50 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <SliderInput
                        label="Сумма"
                        value={income.amount}
                        min={0}
                        max={5000000}
                        step={10000}
                        onChange={v => updateIncome(income.id, 'amount', v)}
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={addIncome}
                  className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
                >
                  <Plus size={18} /> Добавить поступление
                </button>
              </div>
            )}

            {step === 3 && result && (
              <div className="space-y-6">
                {/* Status card */}
                <div className={`rounded-2xl border p-8 ${
                  result.hasGap
                    ? 'bg-danger-50 border-danger-200'
                    : 'bg-accent-50 border-accent-200'
                }`}>
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                      result.hasGap ? 'bg-danger-100' : 'bg-accent-100'
                    }`}>
                      {result.hasGap
                        ? <AlertTriangle className="text-danger-600" size={24} />
                        : <CheckCircle className="text-accent-600" size={24} />
                      }
                    </div>
                    <div>
                      <h2 className={`text-xl font-semibold mb-2 ${result.hasGap ? 'text-danger-700' : 'text-accent-700'}`}>
                        {result.hasGap ? 'Кассовый разрыв обнаружен!' : 'Кассовый разрыв не ожидается'}
                      </h2>
                      <p className={`text-sm ${result.hasGap ? 'text-danger-600/80' : 'text-accent-600/80'}`}>
                        {result.hasGap
                          ? `Баланс уходит в минус на ${result.gapDays.length} дн. Минимальный баланс: ${formatMoney(result.minBalance)}`
                          : `Минимальный баланс за период: ${formatMoney(result.minBalance)}`
                        }
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-white rounded-xl border border-slate-200 p-5">
                    <div className="text-sm text-slate-500 mb-1">Мин. баланс</div>
                    <div className={`text-xl font-semibold ${result.minBalance < 0 ? 'text-danger-600' : 'text-brand-900'}`}>
                      {formatMoney(result.minBalance)}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-5">
                    <div className="text-sm text-slate-500 mb-1">Можно вывести</div>
                    <div className="text-xl font-semibold text-accent-600">
                      {formatMoney(result.safeToWithdraw)}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl border border-slate-200 p-5">
                    <div className="text-sm text-slate-500 mb-1">Дней в минусе</div>
                    <div className={`text-xl font-semibold ${result.gapDays.length > 0 ? 'text-danger-600' : 'text-brand-900'}`}>
                      {result.gapDays.length}
                    </div>
                  </div>
                </div>

                {/* Promo: Платежный календарь */}
                <PromoBlock
                  icon={<BarChart3 className="text-brand-400" size={24} />}
                  title="Платежный календарь Финтабло"
                  description="Автоматический прогноз кассовых разрывов на основе реальных данных. Подключите банки — и видите будущее своих финансов."
                  href="https://fintablo.ru/features/payment_schedule"
                  linkText="Узнать подробнее"
                  variant="default"
                />

                {/* Chart */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-base font-semibold text-brand-900 mb-4">Прогноз баланса на 30 дней</h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={result.forecast} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                        <defs>
                          <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#2951ca" stopOpacity={0.2} />
                            <stop offset="95%" stopColor="#2951ca" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <XAxis
                          dataKey="date"
                          tick={{ fontSize: 12, fill: '#94a3b8' }}
                          tickLine={false}
                          axisLine={{ stroke: '#e2e8f0' }}
                          interval={4}
                        />
                        <YAxis
                          tick={{ fontSize: 12, fill: '#94a3b8' }}
                          tickLine={false}
                          axisLine={false}
                          tickFormatter={v => (v / 1000).toFixed(0) + 'K'}
                        />
                        <Tooltip
                          contentStyle={{
                            background: '#091a4e',
                            border: 'none',
                            borderRadius: '12px',
                            color: '#f1f5f9',
                            fontSize: '13px',
                            padding: '12px 16px',
                          }}
                          formatter={(value) => [formatMoney(Number(value)), 'Баланс']}
                          labelFormatter={(label) => String(label)}
                        />
                        <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="4 4" strokeOpacity={0.5} />
                        <Area
                          type="monotone"
                          dataKey="balance"
                          stroke="#2951ca"
                          strokeWidth={2.5}
                          fill="url(#balanceGrad)"
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Events timeline */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                  <h3 className="text-base font-semibold text-brand-900 mb-4">Ключевые даты</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {result.forecast.filter(f => f.events.length > 0).map((f, i) => (
                      <div key={i} className="flex items-center gap-4 py-2 px-3 rounded-lg hover:bg-slate-50">
                        <span className="text-sm font-medium text-slate-500 w-16 shrink-0">{f.date}</span>
                        <div className="flex-1 flex flex-wrap gap-2">
                          {f.events.map((ev, j) => (
                            <span
                              key={j}
                              className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                                ev.startsWith('-')
                                  ? 'bg-danger-50 text-danger-600'
                                  : 'bg-accent-50 text-accent-600'
                              }`}
                            >
                              {ev}
                            </span>
                          ))}
                        </div>
                        <span className={`text-sm font-medium shrink-0 ${f.balance < 0 ? 'text-danger-600' : 'text-slate-700'}`}>
                          {formatMoney(f.balance)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Promo: Соберите деньги */}
                <div className="bg-gradient-to-r from-brand-900 to-brand-800 rounded-2xl p-8 border border-brand-700">
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-white/70 text-xs font-medium mb-4">
                        <Building2 size={14} />
                        Финтабло
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-2">
                        Соберите все деньги в одном месте
                      </h3>
                      <p className="text-white/50 text-sm mb-5 leading-relaxed">
                        Автоматический сбор данных из банков и 1С. Платежный календарь с прогнозом кассовых разрывов. Видите все финансы бизнеса на одном экране.
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <a
                          href="https://fintablo.ru/features/payment_schedule"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-400 text-white rounded-lg text-sm font-medium transition-colors"
                        >
                          Подробнее <ArrowRight size={15} />
                        </a>
                        <button
                          onClick={onShowLead}
                          className="px-5 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-lg text-sm font-medium transition-colors border border-white/10 cursor-pointer"
                        >
                          Попробовать бесплатно
                        </button>
                      </div>
                    </div>
                    <div className="w-full md:w-56 grid grid-cols-2 gap-3">
                      {[
                        { label: 'Банков', value: '50+' },
                        { label: 'Интеграций', value: '30+' },
                        { label: 'Компаний', value: '2000+' },
                        { label: 'Дней триал', value: '14' },
                      ].map(stat => (
                        <div key={stat.label} className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                          <div className="text-lg font-bold text-white">{stat.value}</div>
                          <div className="text-xs text-white/40">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          {step > 0 && step < 3 ? (
            <button
              onClick={goBack}
              className="flex items-center gap-2 px-5 py-3 text-slate-600 hover:text-brand-900 font-medium transition-colors"
            >
              <ArrowLeft size={18} /> Назад
            </button>
          ) : <div />}
          {step < 3 && (
            <button
              onClick={goNext}
              className="flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors cursor-pointer shadow-lg shadow-brand-500/25"
            >
              {step === 2 ? 'Рассчитать' : 'Далее'} <ArrowRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
