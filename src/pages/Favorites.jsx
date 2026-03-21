import TopHeader from '../components/layout/TopHeader.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import ProductCard from '../components/home/ProductCard.jsx'
import { useFavoritesStore } from '../store/useFavoritesStore.js'
import { products } from '../data/products.js'

export default function Favorites() {
  const { favorites } = useFavoritesStore()
  const favList = favorites.map((id) => products.find((p) => p.id === id)).filter(Boolean)

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Sevimlilar" subtitle="Saqlangan taomlar" showBack showLocation={false} />
      <div className="px-5">
        {favList.length === 0 ? (
          <EmptyState title="Sevimlilar bo‘sh" subtitle="Yoqqan taomlarni yurakchaga bosing" icon="💛" />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {favList.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
