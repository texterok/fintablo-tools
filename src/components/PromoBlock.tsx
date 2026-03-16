import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  icon: ReactNode
  title: string
  description: string
  href: string
  linkText?: string
  variant?: 'default' | 'accent'
}

export function PromoBlock({ icon, title, description, href, linkText = 'Подробнее', variant = 'default' }: Props) {
  const bg = variant === 'accent'
    ? 'bg-gradient-to-r from-brand-900 to-brand-800 border-brand-700'
    : 'bg-brand-50 border-brand-100'
  const text = variant === 'accent' ? 'text-white' : 'text-brand-900'
  const sub = variant === 'accent' ? 'text-white/60' : 'text-slate-500'
  const link = variant === 'accent'
    ? 'bg-brand-500 hover:bg-brand-400 text-white'
    : 'bg-brand-500 hover:bg-brand-600 text-white'

  return (
    <div className={`rounded-xl border p-6 ${bg}`}>
      <div className="flex items-start gap-4">
        <div className="shrink-0 mt-0.5">{icon}</div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-base font-semibold mb-1.5 ${text}`}>{title}</h4>
          <p className={`text-sm leading-relaxed mb-4 ${sub}`}>{description}</p>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${link}`}
          >
            {linkText} <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}
