import { Bell, ShoppingBag, Percent } from 'lucide-react'

const iconMap = {
  order: ShoppingBag,
  promo: Percent,
  status: Bell,
}

export default function NotificationCard({ item }) {
  const Icon = iconMap[item.type] || Bell
  return (
    <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm flex gap-3">
      <div className="h-11 w-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
        <Icon size={18} />
      </div>
      <div className="flex-1">
        <p className="text-sm font-semibold text-slate-900">{item.title}</p>
        <p className="text-xs text-slate-500">{item.message}</p>
        <p className="text-[11px] text-amber-600 font-semibold mt-1">{item.time}</p>
      </div>
    </div>
  )
}
