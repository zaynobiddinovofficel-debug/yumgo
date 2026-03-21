import { useMemo, useState } from 'react'
import { PRODUCTS, RECENTS } from '../data/data.js'
import ProductCard from '../components/ProductCard.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { IcoBack, IcoSearch, IcoFilter } from '../components/Icons.jsx'
import SectionHeader from '../components/common/SectionHeader.jsx'
import { useLang } from '../store/useLang.js'
import { useAppStore } from '../store/useAppStore.js'

export default function SearchScreen({ onClose, onOpenDetail }) {
  const { t } = useLang()
  const { favorites, toggleFavorite } = useAppStore()
  const favs = new Set(favorites)
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="shrink-0 px-4 pt-5 pb-3 flex items-center gap-3">
        <button
          className="w-10 h-10 rounded-[13px] flex items-center justify-center"
          style={{ background: '#F3F3F8' }}
          onClick={onClose}
        >
          <IcoBack size={18} />
        </button>
        <div className="flex-1 flex items-center gap-2 bg-[#F3F3F8] rounded-[14px] px-3 py-2.5">
          <IcoSearch size={16} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('search_placeholder', 'Qidirish...')}
            className="flex-1 bg-transparent text-[14px] font-body outline-none placeholder-[#C8C8D8]"
            style={{ color: '#1A1A2E' }}
          />
          {query ? (
            <button onClick={() => setQuery('')} className="text-[16px]" style={{ color: '#C8C8D8' }}>
              ×
            </button>
          ) : (
            <button className="w-8 h-8 rounded-[10px] flex items-center justify-center" style={{ background: '#FFBE00' }}>
              <IcoFilter size={14} />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 scroll-y px-4 pb-4">
        <SectionHeader title="So‘ngi qidiruvlar" />
        <div className="flex gap-2 flex-wrap mb-4">
          {RECENTS.map((item) => (
            <button
              key={item}
              onClick={() => setQuery(item)}
              className="px-3 py-1.5 rounded-full text-[12px] font-body font-semibold"
              style={{ background: '#F3F3F8', color: '#555570' }}
            >
              {item}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            emoji="🔍"
            title="Hech narsa topilmadi"
            subtitle="Boshqa so‘z bilan urinib ko‘ring"
            actionLabel="Tozalash"
            onAction={() => setQuery('')}
          />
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
