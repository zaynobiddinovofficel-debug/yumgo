import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopHeader from '../components/layout/TopHeader.jsx'
import SearchBar from '../components/common/SearchBar.jsx'
import ProductCard from '../components/home/ProductCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { products } from '../data/products.js'

const trending = ['Burger', 'Kabob', 'Pizza', 'Salat']

export default function Search() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const results = useMemo(() => {
    if (!query) return products
    return products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
  }, [query])

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Qidiruv" subtitle="Tez toping" showBack onBack={() => navigate(-1)} showLocation={false} />
      <div className="px-5 space-y-4">
        <SearchBar value={query} onChange={setQuery} placeholder="Burger, pitsa..." />

        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {trending.map((item) => (
            <button
              key={item}
              onClick={() => setQuery(item)}
              className="px-3 py-2 rounded-full bg-slate-100 text-xs font-semibold text-slate-700"
            >
              {item}
            </button>
          ))}
        </div>

        {results.length === 0 ? (
          <EmptyState title="Hech narsa topilmadi" subtitle="Boshqa so‘z bilan urinib ko‘ring" icon="🔍" />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {results.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
