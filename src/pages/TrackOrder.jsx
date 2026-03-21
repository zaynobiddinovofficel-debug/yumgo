import TopHeader from '../components/layout/TopHeader.jsx'
import StatusTimeline from '../components/common/StatusTimeline.jsx'
import { useOrderStore } from '../store/useOrderStore.js'
import { formatCurrency } from '../utils/format.js'
import { Phone } from 'lucide-react'

export default function TrackOrder() {
  const { active } = useOrderStore()

  if (!active) {
    return <div className="p-6 text-sm">Aktiv buyurtma yo‘q</div>
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Buyurtma kuzatuvi" subtitle={`#${active.id}`} showBack showLocation={false} />
      <div className="px-5 space-y-4">
        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Taxminiy vaqt</p>
            <p className="text-lg font-extrabold text-slate-900">{active.eta}</p>
          </div>
          <button className="px-4 py-2 rounded-xl bg-amber-400 text-black font-semibold shadow soft-shadow">Yangilash</button>
        </div>

        <StatusTimeline steps={active.steps} />

        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-2">
          <h4 className="text-sm font-bold text-slate-900">Buyurtma tarkibi</h4>
          {active.items.map((item, idx) => (
            <div key={idx} className="flex justify-between text-sm text-slate-700">
              <span>{item.name} × {item.qty}</span>
              <span className="font-semibold">{formatCurrency(item.price || 0)}</span>
            </div>
          ))}
        </div>

        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl bg-black text-white font-semibold shadow-lg">
          <Phone size={18} /> Qo‘llab-quvvatlash
        </button>
      </div>
    </div>
  )
}
