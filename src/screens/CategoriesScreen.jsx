import { useMemo, useState } from 'react'
import { CATEGORIES, PRODUCTS } from '../data/data.js'
import ProductCard from '../components/ProductCard.jsx'
import SectionHeader from '../components/common/SectionHeader.jsx'
import { IcoSearch, IcoFilter } from '../components/Icons.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { useAppStore } from '../store/useAppStore.js'

export default function CategoriesScreen({ onOpenDetail }) {
  const { favorites, toggleFavorite } = useAppStore()
  const favs = new Set(favorites)
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = cat === 'all' || p.category === cat
      const matchQ = p.name.toLowerCase().includes(query.toLowerCase())
      return matchCat && matchQ
    })
  }, [cat, query])

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="shrink-0 px-4 pt-5 pb-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[22px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
            Menu
          </h1>
          <button className="px-3 py-1.5 rounded-full text-[12px] font-body font-semibold" style={{ background: '#FFBE00', color: '#1A1A2E' }}>
            Sort
          </button>
        </div>

        <div className="flex items-center gap-2 bg-[#F3F3F8] rounded-[14px] px-3 py-2.5 mb-3">
          <IcoSearch size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kategoriya bo‘yicha qidirish"
            className="flex-1 bg-transparent text-[14px] font-body outline-none placeholder-[#C8C8D8]"
            style={{ color: '#1A1A2E' }}
          />
          <button className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: '#FFBE00' }}>
            <IcoFilter size={14} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCat(c.id)}
              className="flex flex-col items-center gap-2 rounded-[14px] px-3 py-3 transition-all"
              style={{
                background: cat === c.id ? '#FFBE00' : '#F9F9FB',
                color: cat === c.id ? '#1A1A2E' : '#555570',
                boxShadow: cat === c.id ? '0 6px 16px rgba(255,190,0,0.35)' : 'none',
              }}
            >
              <div className="w-10 h-10 rounded-[12px] flex items-center justify-center text-[20px]" style={{ background: '#FFFFFF' }}>
                {c.emoji}
              </div>
              <span className="text-[12px] font-body font-semibold text-center leading-tight">{c.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 scroll-y px-4 pb-4">
        <SectionHeader title="Taomlar" actionLabel={`${filtered.length} dona`} />
        {filtered.length === 0 ? (
          <EmptyState emoji="🍽️" title="Bu bo‘limda taom yo‘q" subtitle="Boshqa kategoriya tanlang" />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((item, i) => (
              <ProductCard key={item.id} item={item} onPress={onOpenDetail} delay={i % 6} favs={favs} onFav={toggleFavorite} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
