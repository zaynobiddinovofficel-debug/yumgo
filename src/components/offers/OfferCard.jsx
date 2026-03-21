import { ArrowRight } from 'lucide-react'

export default function OfferCard({ offer }) {
  return (
    <div className="rounded-3xl overflow-hidden bg-gradient-to-br from-yellow-200 via-amber-200 to-orange-200 shadow-md">
      <div className="flex items-center gap-4 p-4">
        <div className="flex-1 space-y-1">
          <span className="text-[11px] font-semibold text-amber-700 bg-white/60 px-2 py-1 rounded-full">{offer.badge}</span>
          <h4 className="text-lg font-extrabold text-slate-900 leading-tight">{offer.title}</h4>
          <p className="text-sm text-slate-600">{offer.subtitle}</p>
          <button className="inline-flex items-center gap-1 text-sm font-semibold text-amber-700">
            {offer.cta} <ArrowRight size={14} />
          </button>
        </div>
        <div className="h-24 w-24 rounded-2xl overflow-hidden shadow ring-2 ring-white/60">
          <img src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  )
}
