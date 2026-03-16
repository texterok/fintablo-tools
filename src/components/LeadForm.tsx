import { useState } from 'react'
import { X, Send, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props {
  onClose: () => void
}

export function LeadForm({ onClose }: Props) {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {submitted ? (
            <div className="p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-accent-50 flex items-center justify-center mx-auto mb-5">
                <CheckCircle className="text-accent-500" size={32} />
              </div>
              <h2 className="text-xl font-semibold text-brand-900 mb-2">
                Заявка отправлена
              </h2>
              <p className="text-slate-500 mb-6 text-sm">
                Мы свяжемся с вами в ближайшее время и поможем настроить Финтабло
              </p>
              <button
                onClick={onClose}
                className="px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors cursor-pointer"
              >
                Отлично
              </button>
            </div>
          ) : (
            <>
              <div className="relative bg-brand-900 px-8 py-6">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={20} />
                </button>
                <h2 className="text-xl font-semibold text-white mb-1">
                  Попробуйте Финтабло бесплатно
                </h2>
                <p className="text-white/50 text-sm">
                  14 дней полного доступа. Без привязки карты.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="p-8 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Имя</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Иван"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="ivan@company.ru"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-brand-900 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-colors cursor-pointer shadow-lg shadow-brand-500/25"
                >
                  <Send size={18} /> Начать бесплатно
                </button>
                <p className="text-xs text-center text-slate-400">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </form>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
