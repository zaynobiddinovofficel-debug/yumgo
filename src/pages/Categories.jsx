import { useMemo, useState } from 'react'
import TopHeader from '../components/layout/TopHeader.jsx'
import SearchBar from '../components/common/SearchBar.jsx'
import SectionHeader from '../components/common/SectionHeader.jsx'
import CategoryChip from '../components/common/CategoryChip.jsx'
import ProductCard from '../components/home/ProductCard.jsx'
import { categories } from '../data/categories.js'
import { products } from '../data/products.js'
import { useI18n } from '../i18n/index.js'

export default function Categories() {
  const [selected, setSelected] = useState('all')
  const [query, setQuery] = useState('')
  const { t } = useI18n()

  const filtered = useMemo(() => {
    let list = products
    if (selected !== 'all') list = list.filter((p) => p.category === selected || (selected === 'Tavsiya' && p.isPopular))
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    return list
  }, [selected, query])

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title={t('categories', 'Kategoriyalar')} subtitle="Menuda istaganingizni tanlang" showLocation={false} />
      <div className="px-5 space-y-5">
        <SearchBar value={query} onChange={setQuery} placeholder={t('search_placeholder', 'Taom yoki kategoriya qidiring')} />

        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelected(cat.id)}
              className={`rounded-2xl border px-3 py-3 text-center flex flex-col gap-1 shadow-sm ${
                selected === cat.id ? 'bg-amber-50 border-amber-200' : 'bg-white border-yellow-50'
              }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="text-xs font-semibold text-slate-900">{cat.name}</span>
              <span className="text-[11px] text-slate-500">{cat.count} ta</span>
            </button>
          ))}
        </div>

        <SectionHeader title="Mavjud taomlar" actionLabel={`${filtered.length} ta`} />
        <div className="grid grid-cols-2 gap-3">
          {filtered.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  )
}
