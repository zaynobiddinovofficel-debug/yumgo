import { formatCurrency } from '../../utils/format.js'

export default function PriceTag({ value, old }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-lg font-extrabold text-slate-900">{formatCurrency(value)}</span>
      {old && <span className="text-xs text-slate-400 line-through">{formatCurrency(old)}</span>}
    </div>
  )
}
