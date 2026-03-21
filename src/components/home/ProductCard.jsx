import { useNavigate } from 'react-router-dom'
import FavoriteButton from '../common/FavoriteButton.jsx'
import PriceTag from '../common/PriceTag.jsx'
import RatingStars from '../common/RatingStars.jsx'
import { useCartStore } from '../../store/useCartStore.js'
import { ShoppingBag, Flame } from 'lucide-react'

export default function ProductCard({ product }) {
  const navigate = useNavigate()
  const { add } = useCartStore()

  return (
    <div className="relative rounded-3xl bg-white border border-yellow-50 shadow-[0_16px_50px_rgba(0,0,0,0.06)] p-4 space-y-3">
      <div className="relative">
        <button
          onClick={() => navigate(`/product/${product.id}`)}
          className="block h-36 w-full rounded-2xl overflow-hidden shine"
        >
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
        </button>
        <div className="absolute top-2 left-2 flex gap-2">
          {product.isNew && <span className="px-3 py-1 rounded-full bg-white/90 text-xs font-semibold">Yangi</span>}
          {product.isPopular && (
            <span className="px-3 py-1 rounded-full bg-amber-400 text-black text-xs font-semibold inline-flex items-center gap-1">
              <Flame size={14} /> Hot
            </span>
          )}
        </div>
        <div className="absolute top-2 right-2">
          <FavoriteButton id={product.id} />
        </div>
      </div>
      <div className="space-y-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="text-[15px] font-bold text-slate-900 leading-snug">{product.name}</h4>
            <p className="text-xs text-slate-500">{product.calories} kcal · {product.prepTime}</p>
          </div>
          <PriceTag value={product.price} old={product.oldPrice} />
        </div>
        <div className="flex items-center justify-between pt-1">
          <RatingStars value={product.rating} />
          <button
            onClick={() => add(product.id, 1)}
            className="h-10 w-10 rounded-full bg-black text-white flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.2)]"
          >
            <ShoppingBag size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
