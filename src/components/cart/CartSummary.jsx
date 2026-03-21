import { formatCurrency } from '../../utils/format.js'

export default function CartSummary({ subtotal, delivery = 0, fee = 3000 }) {
  const total = subtotal + delivery + fee
  return (
    <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-2">
      <div className="flex justify-between text-sm text-slate-700">
        <span>Oraliq</span>
        <span className="font-semibold text-slate-900">{formatCurrency(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm text-slate-700">
        <span>Servis</span>
        <span className="font-semibold text-slate-900">{formatCurrency(fee)}</span>
      </div>
      <div className="flex justify-between text-sm text-slate-700">
        <span>Yetkazish</span>
        <span className="font-semibold text-slate-900">{delivery ? formatCurrency(delivery) : '0 so\'m'}</span>
      </div>
      <div className="pt-2 flex justify-between items-center">
        <span className="text-sm text-slate-500">Jami</span>
        <span className="text-xl font-extrabold text-slate-900">{formatCurrency(total)}</span>
      </div>
    </div>
  )
}
