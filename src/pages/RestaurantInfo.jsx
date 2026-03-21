import TopHeader from '../components/layout/TopHeader.jsx'
import { MapPin, Phone, Clock3 } from 'lucide-react'

export default function RestaurantInfo() {
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Restoran" subtitle="Yumgo Central" showBack showLocation={false} />
      <div className="px-5 space-y-4">
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1544145945-f90425340c7b?auto=format&fit=crop&w=900&q=80"
            alt="Restaurant"
            className="h-48 w-full object-cover"
          />
        </div>

        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-2">
          <InfoRow icon={<MapPin size={16} />} label="Manzil" value="Toshkent, Muqimiy 12" />
          <InfoRow icon={<Clock3 size={16} />} label="Ish vaqti" value="Har kuni 09:00 - 23:00" />
          <InfoRow icon={<Phone size={16} />} label="Telefon" value="+998 90 123 45 67" />
        </div>

        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-2">
          <h4 className="text-sm font-bold text-slate-900">Qisqacha</h4>
          <p className="text-sm text-slate-600">
            Yumgo – zamonaviy fast casual restoran. Biz tez tayyor bo‘ladigan, ammo premium ta’mga ega taomlarni taqdim etamiz.
          </p>
          <div className="flex gap-2 flex-wrap">
            {['Halol', 'Tez xizmat', 'Qulay stol', 'Wi‑Fi', 'Keng menyu'].map((tag) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="h-32 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 border border-slate-100 flex items-center justify-center text-slate-500 text-sm">
          Xarita yuklanmoqda...
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">{icon}</div>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  )
}
