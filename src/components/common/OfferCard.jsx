export default function OfferCard({ offer, onPress, delay = 0 }) {
  return (
    <button
      onClick={onPress}
      className={`relative w-full rounded-[20px] overflow-hidden bg-white text-left shadow-card animate-slideUp d${(delay % 8) + 1}`}
      style={{ minHeight: 130 }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#FFE066] via-[#FFBE00] to-[#FF9F1C] opacity-90" />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-white/20 blur-2xl" />
      </div>
      <div className="relative flex items-center gap-3 p-4">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-20 h-20 rounded-[16px] object-cover shadow-card-lg border-2 border-white/60"
        />
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className="px-2.5 py-1 rounded-full text-[10px] font-body font-bold"
              style={{ background: '#1A1A2E', color: '#FFBE00' }}
            >
              {offer.badge}
            </span>
            <span className="text-[11px] font-body" style={{ color: '#1A1A2E' }}>
              {offer.desc}
            </span>
          </div>
          <p className="text-[16px] font-display font-black leading-snug" style={{ color: '#1A1A2E' }}>
            {offer.title}
          </p>
          <p className="text-[12px] font-body mt-1" style={{ color: '#1A1A2E' }}>
            Buyurtma bering →
          </p>
        </div>
      </div>
    </button>
  )
}
