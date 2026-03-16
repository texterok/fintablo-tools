interface Props {
  label: string
  value: number
  min: number
  max: number
  step?: number
  suffix?: string
  onChange: (value: number) => void
}

export function SliderInput({ label, value, min, max, step = 1000, suffix = '\u20BD', onChange }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <div className="flex items-center gap-1">
          <input
            type="number"
            value={value || ''}
            onChange={e => onChange(Number(e.target.value))}
            className="w-32 text-right text-sm font-semibold text-brand-900 bg-brand-50 border border-brand-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
          <span className="text-sm text-slate-400 ml-1">{suffix}</span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full"
      />
      <div className="flex justify-between text-xs text-slate-400 mt-1">
        <span>{(min / 1000).toFixed(0)}K</span>
        <span>{(max / 1000).toFixed(0)}K</span>
      </div>
    </div>
  )
}
