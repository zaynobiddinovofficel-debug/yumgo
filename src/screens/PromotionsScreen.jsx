import { PROMOTIONS } from '../data/data.js'
import OfferCard from '../components/common/OfferCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'

export default function PromotionsScreen({ onOpenHome }) {
  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="shrink-0 px-4 pt-5 pb-3">
        <h1 className="text-[22px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          Aksiyalar
        </h1>
        <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>
          Chegirmalar va maxsus takliflar
        </p>
      </div>
      <div className="flex-1 scroll-y px-4 pb-5 flex flex-col gap-3">
        {PROMOTIONS.length === 0 ? (
          <EmptyState emoji="🏷️" title="Hozircha aksiya yo‘q" subtitle="Tez orada yangilanadi" />
        ) : (
          PROMOTIONS.map((p, i) => <OfferCard key={p.id} offer={p} delay={i} onPress={onOpenHome} />)
        )}
      </div>
    </div>
  )
}
