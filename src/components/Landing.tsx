import { TrendingDown, GitBranch, ArrowRight, AlertTriangle, Shield, Calculator } from 'lucide-react'
import { motion } from 'framer-motion'
import type { Page } from '../types'

interface LandingProps {
  onNavigate: (page: Page) => void
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export function Landing({ onNavigate }: LandingProps) {
  return (
    <div className="min-h-screen bg-[#f7f8fc]">
      {/* Hero */}
      <header className="relative overflow-hidden bg-brand-900 text-white">
        <div className="absolute inset-0">
          <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-brand-500/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-40 -left-20 w-[400px] h-[400px] bg-brand-400/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-12 pb-20">
          {/* Nav */}
          <nav className="flex items-center justify-between mb-16">
            <div className="text-xl font-bold tracking-tight">Финтабло</div>
            <a
              href="https://fintablo.ru"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              fintablo.ru
            </a>
          </nav>

          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-danger-500/15 text-danger-400 text-sm font-medium mb-6 border border-danger-500/20"
            >
              <AlertTriangle size={15} />
              42% малых бизнесов закрываются из-за кассовых разрывов
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl md:text-[56px] font-bold leading-[1.1] tracking-tight mb-6"
            >
              Защитите бизнес
              <br />
              от кассовых разрывов
              <br />
              <span className="text-brand-300">заранее</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/60 max-w-xl mb-10 leading-relaxed"
            >
              Кассовый разрыв — это когда деньги на счету закончились, а обязательства остались.
              Зарплаты, аренда, налоги не ждут. Узнайте заранее, грозит ли это вашему бизнесу.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-6 text-sm text-white/40"
            >
              <div className="flex items-center gap-2">
                <Shield size={16} />
                Данные не сохраняются
              </div>
              <div className="flex items-center gap-2">
                <Calculator size={16} />
                Расчет за 2 минуты
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Stats bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-5 grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-brand-900">29%</div>
            <div className="text-sm text-slate-500 mt-1">бизнесов сталкивались с кассовым разрывом</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-danger-500">3-7 дней</div>
            <div className="text-sm text-slate-500 mt-1">средний срок кассового разрыва</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-accent-500">90%</div>
            <div className="text-sm text-slate-500 mt-1">разрывов можно предотвратить заранее</div>
          </div>
        </div>
      </div>

      {/* Tools */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-6xl mx-auto px-6 py-16"
      >
        <motion.div variants={item} className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-900 mb-3">
            Бесплатные инструменты для вашего бизнеса
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto">
            Проверьте финансовое здоровье бизнеса прямо сейчас — без регистрации
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div variants={item}>
            <button
              onClick={() => onNavigate('cash-gap')}
              className="group w-full text-left bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-lg hover:shadow-brand-500/8 hover:border-brand-300 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-danger-50 flex items-center justify-center mb-6">
                <TrendingDown className="text-danger-500" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-brand-900 mb-3">
                Прогноз кассового разрыва
              </h3>
              <p className="text-slate-500 mb-6 leading-relaxed">
                Введите баланс, расходы и поступления — увидите, хватит ли денег на месяц вперед и сколько безопасно вывести.
              </p>
              <div className="flex items-center gap-2 text-brand-500 font-medium group-hover:gap-3 transition-all">
                Проверить сейчас <ArrowRight size={18} />
              </div>
            </button>
          </motion.div>

          <motion.div variants={item}>
            <button
              onClick={() => onNavigate('scenario')}
              className="group w-full text-left bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:shadow-lg hover:shadow-brand-500/8 hover:border-brand-300 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-brand-50 flex items-center justify-center mb-6">
                <GitBranch className="text-brand-500" size={28} />
              </div>
              <h3 className="text-xl font-semibold text-brand-900 mb-3">
                Что будет, если...?
              </h3>
              <p className="text-slate-500 mb-6 leading-relaxed">
                Аренда вырастет на 30%? Выручка упадет на 20%? Просчитайте сценарии и примите решение на основе цифр.
              </p>
              <div className="flex items-center gap-2 text-brand-500 font-medium group-hover:gap-3 transition-all">
                Смоделировать <ArrowRight size={18} />
              </div>
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Promo */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="bg-brand-900 rounded-2xl p-10 md:p-14 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Платежный календарь в Финтабло
            </h3>
            <p className="text-white/60 leading-relaxed mb-6">
              Не гадайте — видите все будущие платежи на одном экране. Автоматический прогноз кассовых разрывов на основе реальных данных из банков и 1С.
            </p>
            <a
              href="https://fintablo.ru/features/payment_schedule"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-400 text-white rounded-lg font-medium transition-colors"
            >
              Подробнее <ArrowRight size={18} />
            </a>
          </div>
          <div className="w-full md:w-80 bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="text-sm text-white/40 mb-3">Как это работает:</div>
            <div className="space-y-3">
              {['Подключите банки и 1С', 'Финтабло соберет все платежи', 'Видите разрывы до того, как они случились'].map((text, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-brand-500 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </div>
                  <div className="text-sm text-white/70">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-slate-400 text-sm">
            <span className="font-semibold text-brand-900">Финтабло</span> — управление финансами бизнеса
          </div>
          <a
            href="https://fintablo.ru"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white rounded-lg font-medium text-sm transition-colors"
          >
            Попробовать бесплатно
            <ArrowRight size={16} />
          </a>
        </div>
      </footer>
    </div>
  )
}
