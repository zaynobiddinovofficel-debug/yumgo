import TopHeader from '../components/layout/TopHeader.jsx'
import LanguageSwitcher from '../components/common/LanguageSwitcher.jsx'
import { useNavigate } from 'react-router-dom'
import { Heart, Bell, MessageSquare, Info } from 'lucide-react'

export default function Profile() {
  const navigate = useNavigate()
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Profil" subtitle="Mehmon" showLocation={false} />
      <div className="px-5 space-y-4">
        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm flex items-center gap-3">
          <div className="h-12 w-12 rounded-2xl bg-amber-100 text-amber-700 font-extrabold text-lg flex items-center justify-center">MN</div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-900">Mehmon</p>
            <p className="text-xs text-slate-500">Loyallik: Silver</p>
          </div>
          <LanguageSwitcher />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Shortcut label="Sevimlilar" icon={<Heart size={18} />} onClick={() => navigate('/favorites')} />
          <Shortcut label="Buyurtmalar" icon="🧾" onClick={() => navigate('/orders')} />
          <Shortcut label="Bildirishnomalar" icon={<Bell size={18} />} onClick={() => navigate('/notifications')} />
          <Shortcut label="Restoran ma’lumoti" icon={<Info size={18} />} onClick={() => navigate('/restaurant')} />
          <Shortcut label="Fikr qoldirish" icon={<MessageSquare size={18} />} onClick={() => navigate('/feedback')} />
        </div>

        <button className="w-full py-3 rounded-2xl bg-slate-100 text-slate-700 font-semibold">Chiqish</button>
      </div>
    </div>
  )
}

function Shortcut({ label, icon, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 rounded-2xl bg-white border border-yellow-50 shadow-sm px-3 py-3 text-sm font-semibold text-slate-800"
    >
      <span className="h-10 w-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">{icon}</span>
      {label}
    </button>
  )
}
