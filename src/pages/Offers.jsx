import TopHeader from '../components/layout/TopHeader.jsx'
import OfferCard from '../components/offers/OfferCard.jsx'
import { offers } from '../data/offers.js'

export default function Offers() {
  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Aksiyalar" subtitle="Chegirma va bonuslar" showBack showLocation={false} />
      <div className="px-5 space-y-3">
        {offers.map((offer) => (
          <OfferCard key={offer.id} offer={offer} />
        ))}
      </div>
    </div>
  )
}
