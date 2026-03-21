import { formatCurrency } from '../../utils/format.js'
import { ArrowRight } from 'lucide-react'

export default function OrderCard({ order, onReorder }) {
  return (
    <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm flex items-center gap-3">
      <div className="h-12 w-12 rounded-xl bg-amber-100 text-amber-700 font-extrabold text-sm flex items-center justify-center">
        #{order.id.split('-')[1]}
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-slate-900">{order.items.join(', ')}</p>
        <p className="text-xs text-slate-500">{order.date} · {order.status}</p>
        <p className="text-sm font-bold text-slate-900 mt-1">{formatCurrency(order.total)}</p>
      </div>
      <button
        onClick={onReorder}
        className="px-3 py-2 rounded-xl bg-black text-white text-xs font-semibold flex items-center gap-1"
      >
        Qayta <ArrowRight size={14} />
      </button>
    </div>
  )
}
