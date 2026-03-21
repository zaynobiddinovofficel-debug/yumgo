import { useLocation, useNavigate } from 'react-router-dom'
import { CheckCircle2, MapPin } from 'lucide-react'
import { formatCurrency } from '../utils/format.js'

export default function OrderSuccess() {
  const navigate = useNavigate()
  const { state } = useLocation()
  const orderId = state?.id || 'YG-4822'
  const total = state?.total || 0

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 text-center gap-4">
      <div className="h-20 w-20 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-inner">
        <CheckCircle2 size={42} />
      </div>
      <div>
        <p className="text-sm text-slate-500">Buyurtma raqami</p>
        <h1 className="text-3xl font-extrabold text-slate-900">{orderId}</h1>
      </div>
      <p className="text-sm text-slate-600 max-w-sm">
        Buyurtmangiz qabul qilindi va oshpazlarimiz tayyorlashni boshlashdi. {formatCurrency(total)} summada to‘lov qilasiz.
      </p>
      <div className="flex items-center gap-2 text-sm font-semibold text-amber-700 bg-amber-50 px-4 py-2 rounded-full">
        <MapPin size={16} /> Taxminiy vaqt: 15-20 daqiqa
      </div>
      <div className="flex gap-3 w-full">
        <button onClick={() => navigate('/home')} className="flex-1 bg-slate-100 text-slate-800 py-3 rounded-2xl font-semibold">
          Menyuga qaytish
        </button>
        <button onClick={() => navigate('/track')} className="flex-1 bg-black text-white py-3 rounded-2xl font-semibold shadow-lg">
          Kuzatish
        </button>
      </div>
    </div>
  )
}
