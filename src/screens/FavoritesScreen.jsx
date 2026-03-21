import ProductCard from '../components/ProductCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { PRODUCTS } from '../data/data.js'
import { useAppStore } from '../store/useAppStore.js'

export default function FavoritesScreen({ onOpenDetail }) {
  const { favorites, toggleFavorite } = useAppStore()
  const favs = new Set(favorites)
  const items = PRODUCTS.filter((p) => favs.has(p.id))

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="shrink-0 px-4 pt-5 pb-3">
        <h1 className="text-[22px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          Sevimlilar
        </h1>
        <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>
          Tez buyurtma uchun saqlangan taomlar
        </p>
      </div>
      <div className="flex-1 scroll-y px-4 pb-4">
        {items.length === 0 ? (
          <EmptyState
            emoji="❤️"
            title="Sevimlilar bo‘sh"
            subtitle="Sizga yoqqan taomni yurakcha tugmasi bilan saqlang"
          />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {items.map((item, i) => (
              <ProductCard key={item.id} item={item} onPress={onOpenDetail} delay={i % 6} favs={favs} onFav={toggleFavorite} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
