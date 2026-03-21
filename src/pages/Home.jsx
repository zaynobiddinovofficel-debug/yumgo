import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopHeader from '../components/layout/TopHeader.jsx'
import SearchBar from '../components/common/SearchBar.jsx'
import PromoBanner from '../components/common/PromoBanner.jsx'
import SectionHeader from '../components/common/SectionHeader.jsx'
import CategoryChip from '../components/common/CategoryChip.jsx'
import ProductCard from '../components/home/ProductCard.jsx'
import CartPreviewBar from '../components/layout/CartPreviewBar.jsx'
import { offers } from '../data/offers.js'
import { products } from '../data/products.js'
import { categories } from '../data/categories.js'
import { useCartStore } from '../store/useCartStore.js'
import { useFavoritesStore } from '../store/useFavoritesStore.js'
import { useI18n } from '../i18n/index.js'
import LanguageSwitcher from '../components/common/LanguageSwitcher.jsx'
import { Heart } from 'lucide-react'

export default function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('all')
  const { total, totalCount } = useCartStore()
  const { favorites } = useFavoritesStore()
  const { t } = useI18n()

  const filtered = useMemo(() => {
    let list = products
    if (cat !== 'all') list = list.filter((p) => p.category === cat || (cat === 'Tavsiya' && p.isPopular))
    if (query) list = list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
    return list
  }, [cat, query])

  const popular = filtered.filter((p) => p.isPopular).slice(0, 4)
  const recommended = filtered.filter((p) => p.isNew || p.isPromo).slice(0, 4)

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader
        title={t('home_greeting', 'Yoqimli ishtaha!')}
        subtitle="Yumgo – tez, mazali, qulay"
        rightSlot={<LanguageSwitcher compact />}
        showLocation={false}
      />

      <div className="px-5 space-y-5">
        <SearchBar value={query} onChange={setQuery} placeholder={t('search_placeholder', 'Taom yoki kategoriya qidiring')} onFilter={() => setCat('all')} />

        <PromoBanner
          title="Cheezy Friday"
          subtitle="Burger + kartoshka + limonad faqat 79 000 so‘m"
          badge="Yangi taklif"
          cta="Ko‘rish"
          image="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
          onClick={() => navigate('/offers')}
        />

        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((c) => (
            <CategoryChip key={c.id} label={c.name} active={cat === c.id} onClick={() => setCat(c.id)} />
          ))}
        </div>

        <SectionHeader title={t('popular', 'Ommabop')} actionLabel={t('see_all', "Barchasini ko'rish")} onAction={() => navigate('/categories')} />
        <div className="grid grid-cols-2 gap-3">
          {popular.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <SectionHeader title={t('recommended', 'Tavsiya etilgan')} actionLabel={t('offers', 'Aksiyalar')} onAction={() => navigate('/offers')} />
        <div className="grid grid-cols-2 gap-3">
          {recommended.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>

        <SectionHeader title={t('favorites', 'Sevimlilar')} actionLabel={`${favorites.length || 0}`} onAction={() => navigate('/favorites')} />
        <div className="flex gap-3 overflow-x-auto pb-2">
          {favorites.length === 0 ? (
            <div className="px-4 py-3 rounded-2xl bg-white border border-yellow-50 text-sm text-slate-500 flex items-center gap-2">
              <Heart size={16} className="text-amber-500" /> Hali sevimlilar yo‘q
            </div>
          ) : (
            favorites.map((id) => {
              const p = products.find((x) => x.id === id)
              return p ? (
                <button
                  key={id}
                  onClick={() => navigate(`/product/${id}`)}
                  className="min-w-[140px] rounded-2xl bg-white border border-yellow-50 shadow-sm overflow-hidden text-left"
                >
                  <img src={p.image} alt={p.name} className="h-24 w-full object-cover" />
                  <div className="p-3">
                    <p className="text-sm font-semibold text-slate-900">{p.name}</p>
                    <p className="text-xs text-slate-500">{p.prepTime}</p>
                  </div>
                </button>
              ) : null
            })
          )}
        </div>
      </div>

      <CartPreviewBar count={totalCount()} total={total()} />
    </div>
  )
}
