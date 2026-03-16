import { useState } from 'react'
import { ArrowLeft, Plus, Trash2, ArrowRight, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import type { ScenarioParam, Page } from '../types'
import { generateId, formatMoney } from '../utils'
import { SliderInput } from './SliderInput'
import { PromoBlock } from './PromoBlock'

interface Props {
  onNavigate: (page: Page) => void
  onShowLead: () => void
}

const defaultParams: ScenarioParam[] = [
  { id: generateId(), name: 'Выручка', monthlyAmount: 1500000, isExpense: false },
  { id: generateId(), name: 'Зарплаты', monthlyAmount: 500000, isExpense: true },
  { id: generateId(), name: 'Аренда', monthlyAmount: 150000, isExpense: true },
  { id: generateId(), name: 'Маркетинг', monthlyAmount: 200000, isExpense: true },
  { id: generateId(), name: 'Прочие расходы', monthlyAmount: 100000, isExpense: true },
]

interface Scenario {
  id: string
  name: string
  changes: Record<string, number>
}

const COLORS = ['#2951ca', '#22c55e', '#8b5cf6', '#f59e0b', '#06b6d4', '#ec4899']

export function ScenarioCalculator({ onNavigate, onShowLead }: Props) {
  const [step, setStep] = useState<'input' | 'result'>('input')
  const [params, setParams] = useState<ScenarioParam[]>(defaultParams)
  const [scenarios, setScenarios] = useState<Scenario[]>([
    { id: generateId(), name: 'Аренда +30%', changes: {} },
    { id: generateId(), name: 'Выручка -20%', changes: {} },
  ])

  const addParam = (isExpense: boolean) => {
    setParams(prev => [...prev, { id: generateId(), name: '', monthlyAmount: 0, isExpense }])
  }

  const removeParam = (id: string) => {
    setParams(prev => prev.filter(p => p.id !== id))
  }

  const updateParam = (id: string, field: keyof ScenarioParam, value: string | number | boolean) => {
    setParams(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p))
  }

  const addScenario = () => {
    setScenarios(prev => [...prev, { id: generateId(), name: 'Новый сценарий', changes: {} }])
  }

  const removeScenario = (id: string) => {
    setScenarios(prev => prev.filter(s => s.id !== id))
  }

  const updateScenarioName = (id: string, name: string) => {
    setScenarios(prev => prev.map(s => s.id === id ? { ...s, name } : s))
  }

  const updateScenarioChange = (scenarioId: string, paramId: string, value: number) => {
    setScenarios(prev => prev.map(s =>
      s.id === scenarioId ? { ...s, changes: { ...s.changes, [paramId]: value } } : s
    ))
  }

  const calcProfit = (changes: Record<string, number> = {}) => {
    let income = 0
    let expense = 0
    for (const p of params) {
      const multiplier = 1 + (changes[p.id] || 0) / 100
      const adjusted = p.monthlyAmount * multiplier
      if (p.isExpense) expense += adjusted
      else income += adjusted
    }
    return { income, expense, profit: income - expense, margin: income > 0 ? ((income - expense) / income) * 100 : 0 }
  }

  const baseResult = calcProfit()

  const scenarioResults = scenarios.map(s => ({
    ...s,
    result: calcProfit(s.changes),
  }))

  const chartData = [
    { name: 'Базовый', profit: Math.round(baseResult.profit), fill: '#2951ca' },
    ...scenarioResults.map((s, i) => ({
      name: s.name,
      profit: Math.round(s.result.profit),
      fill: s.result.profit >= 0
        ? ['#22c55e', '#8b5cf6', '#f59e0b', '#06b6d4'][i % 4]
        : '#ef4444',
    })),
  ]

  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <button
            onClick={() => step === 'result' ? setStep('input') : onNavigate('landing')}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors text-slate-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-brand-900">
              Сценарный калькулятор
            </h1>
            <p className="text-xs text-slate-400">Что будет, если изменятся условия?</p>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {step === 'input' ? (
            <motion.div
              key="input"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Revenue */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center">
                    <TrendingUp className="text-accent-600" size={22} />
                  </div>
                  <h2 className="text-lg font-semibold text-brand-900">Доходы (в месяц)</h2>
                </div>
                <div className="space-y-4">
                  {params.filter(p => !p.isExpense).map(param => (
                    <div key={param.id} className="bg-slate-50 rounded-xl p-4">
                      <div className="flex gap-3 items-center mb-3">
                        <input
                          type="text"
                          value={param.name}
                          onChange={e => updateParam(param.id, 'name', e.target.value)}
                          placeholder="Название"
                          className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-brand-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <button
                          onClick={() => removeParam(param.id)}
                          className="p-2 text-slate-400 hover:text-danger-500 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <SliderInput
                        label="Сумма"
                        value={param.monthlyAmount}
                        min={0}
                        max={10000000}
                        step={50000}
                        onChange={v => updateParam(param.id, 'monthlyAmount', v)}
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => addParam(false)}
                  className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
                >
                  <Plus size={18} /> Добавить доход
                </button>
              </div>

              {/* Expenses */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-danger-50 flex items-center justify-center">
                    <TrendingDown className="text-danger-500" size={22} />
                  </div>
                  <h2 className="text-lg font-semibold text-brand-900">Расходы (в месяц)</h2>
                </div>
                <div className="space-y-4">
                  {params.filter(p => p.isExpense).map(param => (
                    <div key={param.id} className="bg-slate-50 rounded-xl p-4">
                      <div className="flex gap-3 items-center mb-3">
                        <input
                          type="text"
                          value={param.name}
                          onChange={e => updateParam(param.id, 'name', e.target.value)}
                          placeholder="Название"
                          className="flex-1 px-4 py-2.5 bg-white border border-slate-200 rounded-lg text-brand-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                        />
                        <button
                          onClick={() => removeParam(param.id)}
                          className="p-2 text-slate-400 hover:text-danger-500 rounded-lg transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                      <SliderInput
                        label="Сумма"
                        value={param.monthlyAmount}
                        min={0}
                        max={3000000}
                        step={10000}
                        onChange={v => updateParam(param.id, 'monthlyAmount', v)}
                      />
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => addParam(true)}
                  className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
                >
                  <Plus size={18} /> Добавить расход
                </button>
              </div>

              {/* Scenarios */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <h2 className="text-lg font-semibold text-brand-900 mb-2">Сценарии: что если?</h2>
                <p className="text-sm text-slate-500 mb-6">Задайте % изменения для каждого параметра</p>

                <div className="space-y-6">
                  {scenarios.map((scenario, si) => (
                    <div key={scenario.id} className="p-5 bg-slate-50 rounded-xl border border-slate-200">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[(si + 1) % COLORS.length] }} />
                        <input
                          type="text"
                          value={scenario.name}
                          onChange={e => updateScenarioName(scenario.id, e.target.value)}
                          className="flex-1 text-base font-medium bg-transparent text-brand-900 focus:outline-none border-b border-transparent focus:border-brand-500 transition-colors"
                        />
                        <button
                          onClick={() => removeScenario(scenario.id)}
                          className="p-2 text-slate-400 hover:text-danger-500 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {params.map(param => (
                          <div key={param.id} className="flex flex-col gap-1">
                            <label className="text-xs text-slate-500 truncate">{param.name}</label>
                            <div className="relative">
                              <input
                                type="number"
                                value={scenario.changes[param.id] || ''}
                                onChange={e => updateScenarioChange(scenario.id, param.id, Number(e.target.value))}
                                placeholder="0"
                                className="w-full px-3 py-2 pr-8 bg-white border border-slate-200 rounded-lg text-sm text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500"
                              />
                              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs">%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={addScenario}
                  className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-500 hover:text-brand-600 transition-colors"
                >
                  <Plus size={18} /> Добавить сценарий
                </button>
              </div>

              {/* Calculate button */}
              <div className="flex justify-end">
                <button
                  onClick={() => setStep('result')}
                  className="flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors cursor-pointer shadow-lg shadow-brand-500/25"
                >
                  Рассчитать <ArrowRight size={18} />
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, x: 80 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -80 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Base metrics */}
              <div className="bg-white rounded-2xl border border-slate-200 p-8">
                <h2 className="text-lg font-semibold text-brand-900 mb-6">Базовый сценарий (текущий)</h2>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Доходы</div>
                    <div className="text-xl font-semibold text-accent-600">{formatMoney(baseResult.income)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Расходы</div>
                    <div className="text-xl font-semibold text-danger-600">{formatMoney(baseResult.expense)}</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-500 mb-1">Прибыль</div>
                    <div className={`text-xl font-semibold ${baseResult.profit >= 0 ? 'text-accent-600' : 'text-danger-600'}`}>
                      {formatMoney(baseResult.profit)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Chart comparison */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="text-base font-semibold text-brand-900 mb-4">Сравнение прибыли</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 12, fill: '#94a3b8' }}
                        tickLine={false}
                        axisLine={{ stroke: '#e2e8f0' }}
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
                        formatter={(value) => [formatMoney(Number(value)), 'Прибыль']}
                      />
                      <Bar dataKey="profit" radius={[8, 8, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Scenario details */}
              <div className="space-y-4">
                {scenarioResults.map((s, i) => {
                  const diff = s.result.profit - baseResult.profit
                  const diffPercent = baseResult.profit !== 0 ? (diff / Math.abs(baseResult.profit)) * 100 : 0
                  return (
                    <div key={s.id} className="bg-white rounded-2xl border border-slate-200 p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[(i + 1) % COLORS.length] }} />
                        <h3 className="text-base font-semibold text-brand-900">{s.name}</h3>
                        <span className={`ml-auto text-sm font-medium px-3 py-1 rounded-full ${
                          diff >= 0
                            ? 'bg-accent-50 text-accent-600'
                            : 'bg-danger-50 text-danger-600'
                        }`}>
                          {diff >= 0 ? '+' : ''}{formatMoney(diff)} ({diffPercent >= 0 ? '+' : ''}{diffPercent.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="grid grid-cols-4 gap-4">
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Доходы</div>
                          <div className="text-base font-semibold text-brand-900">{formatMoney(s.result.income)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Расходы</div>
                          <div className="text-base font-semibold text-brand-900">{formatMoney(s.result.expense)}</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Прибыль</div>
                          <div className={`text-base font-semibold ${s.result.profit >= 0 ? 'text-accent-600' : 'text-danger-600'}`}>
                            {formatMoney(s.result.profit)}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 mb-1">Маржа</div>
                          <div className="text-base font-semibold text-brand-900">{s.result.margin.toFixed(1)}%</div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Promo */}
              <PromoBlock
                icon={<BarChart3 className="text-brand-400" size={24} />}
                title="Финансовое моделирование в Финтабло"
                description="Стройте полноценные финансовые модели на основе реальных данных. P&L, Cash Flow и баланс обновляются автоматически."
                href="https://fintablo.ru/features/payment_schedule"
                linkText="Узнать подробнее"
                variant="accent"
              />

              {/* CTA */}
              <div className="bg-gradient-to-r from-brand-900 to-brand-700 rounded-2xl p-8 text-center">
                <h3 className="text-xl font-semibold text-white mb-2">
                  Нужна полноценная финансовая модель?
                </h3>
                <p className="text-white/60 mb-6 text-sm">
                  В Финтабло — автоматические P&L, Cash Flow и баланс на основе реальных операций
                </p>
                <button
                  onClick={onShowLead}
                  className="px-6 py-3 bg-white text-brand-700 rounded-lg font-semibold hover:bg-brand-50 transition-colors cursor-pointer"
                >
                  Попробовать бесплатно
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
