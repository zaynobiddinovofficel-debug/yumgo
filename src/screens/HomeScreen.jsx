import { useState, useEffect, useRef } from 'react'
import { CATEGORIES, PRODUCTS as FOODS, USER, PROMOTIONS } from '../data/data.js'
import ProductCard from '../components/ProductCard.jsx'
import OfferCard from '../components/common/OfferCard.jsx'
import SectionHeader from '../components/common/SectionHeader.jsx'
import { IcoSearch, IcoFilter, IcoBell, IcoStar, IcoClock } from '../components/Icons.jsx'
import LanguageSwitcher from '../components/common/LanguageSwitcher.jsx'
import { useAppStore } from '../store/useAppStore.js'
import { useLang } from '../store/useLang.js'

function useDebounce(value, delay) {
  const [deb, setDeb] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDeb(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return deb
}

const FEATURED = [2, 5, 7] // indices into FOODS for horizontal featured strip

export default function HomeScreen({ onProduct, onSearch, onPromos, onFavorites, favs }) {
  const [cat,       setCat]       = useState('all')
  const [rawQuery,  setRawQuery]  = useState('')
  const [notif,     setNotif]     = useState(true)
  const { favorites, toggleFavorite } = useAppStore()
  const favSet = favs || new Set(favorites)
  const { t } = useLang()
  const query = useDebounce(rawQuery, 260)
  const inputRef = useRef(null)

  const visible = FOODS.filter(f => {
    const matchCat   = cat === 'all' || f.category === cat
    const matchQuery = f.name.toLowerCase().includes(query.toLowerCase()) ||
                       f.desc?.toLowerCase().includes(query.toLowerCase())
    return matchCat && matchQuery
  })

  const featured = FOODS.filter((_, i) => FEATURED.includes(i))

  return (
    <div className="flex flex-col h-full screen-enter" style={{ background: '#FAFAF5' }}>

      {/* ── STICKY HEADER ──────────────────────── */}
      <div className="shrink-0 px-4 pt-5 pb-3 bg-white" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
        {/* Top bar */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <img src={USER.avatar} alt={USER.name}
              className="w-10 h-10 rounded-[13px] object-cover"
              style={{ border: '2.5px solid #FFBE00' }} />
            <div>
              <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>Good morning 👋</p>
              <p className="text-[17px] font-display font-extrabold leading-tight" style={{ color: '#1A1A2E' }}>
                {USER.name}!
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="relative w-10 h-10 rounded-[13px] flex items-center justify-center"
              style={{ background: '#F3F3F8' }}
              onClick={() => setNotif(false)}
            >
              <IcoBell size={20} />
              {notif && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full border-2 border-white"
                  style={{ background: '#FF4757' }} />
              )}
            </button>
            <LanguageSwitcher compact />
          </div>
        </div>

        {/* Search */}
        <div className="search-bar flex items-center gap-2.5 bg-[#F3F3F8] rounded-[14px] px-3.5 py-2.5 mb-3">
          <IcoSearch size={17} />
          <input
            ref={inputRef}
            type="text"
            placeholder={t('search_placeholder', 'Taom qidirish...')}
            value={rawQuery}
            onChange={e => setRawQuery(e.target.value)}
            className="flex-1 bg-transparent text-[14px] font-body outline-none placeholder-[#C8C8D8]"
            style={{ color: '#1A1A2E' }}
          />
          {rawQuery && (
            <button onClick={() => setRawQuery('')}
              className="text-[18px] leading-none" style={{ color: '#C8C8D8' }}>×</button>
          )}
          <button className="w-7 h-7 rounded-[9px] flex items-center justify-center" style={{ background: '#FFBE00' }} onClick={onSearch}>
            <IcoFilter size={15} />
          </button>
        </div>

        {/* Categories */}
        <div className="scroll-x flex gap-2 pb-0.5">
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)}
              className={`pill shrink-0 flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-body font-semibold border transition-all ${
                cat === c.id ? 'active border-transparent' : 'border-[#E8E8F0] bg-white'
              }`}
              style={cat !== c.id ? { color: '#555570' } : { color: '#1A1A2E' }}
            >
              <span>{c.emoji}</span>{c.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── SCROLLABLE CONTENT ─────────────────── */}
      <div className="flex-1 scroll-y">

        {/* Show featured strip only when no search/filter active */}
        {!query && cat === 'all' && (
          <>
            {/* Promo Banner */}
            <div className="px-4 pt-4">
              <div className="promo-banner rounded-[20px] p-4 flex items-center justify-between overflow-hidden relative">
                <div className="absolute -right-4 -top-4 w-32 h-32 rounded-full bg-white/10 pointer-events-none" />
                <div className="relative z-10">
                  <p className="text-[10px] font-body font-bold tracking-widest uppercase mb-1" style={{ color: 'rgba(26,26,46,0.55)' }}>
                    Limited Offer
                  </p>
                  <p className="text-[20px] font-display font-black leading-tight mb-2.5" style={{ color: '#1A1A2E' }}>
                    Birinchi buyurtmaga 30% chegirma!
                  </p>
                  <button className="px-4 py-2 rounded-full text-[12px] font-body font-bold"
                    style={{ background: '#1A1A2E', color: '#FFBE00' }}>
                    Ko‘rish →
                  </button>
                </div>
                <div className="relative z-10 text-[72px] select-none animate-float" style={{ lineHeight: 1 }}>🍕</div>
              </div>
            </div>

            {/* Popular Near You - horizontal scroll */}
            <div className="px-4 pt-5 mb-1">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[17px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>🔥 {t('popular_now','Mashhur')}</h2>
                <button className="text-[12px] font-body font-semibold" style={{ color: '#FFBE00' }} onClick={onPromos}>Ko‘rish</button>
              </div>
              <div className="scroll-x flex gap-3 pb-2">
                {featured.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => onProduct(item)}
                    className={`shrink-0 flex flex-col rounded-[18px] overflow-hidden bg-white animate-slideUp d${i + 1}`}
                    style={{ width: 148, boxShadow: '0 4px 16px rgba(0,0,0,0.08)' }}
                  >
                    <div className="relative w-full h-[100px] overflow-hidden">
                      <img src={item.thumb} alt={item.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                      <div
                        className="absolute top-2 right-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[9px] font-body font-bold"
                        style={{ background: 'rgba(255,190,0,0.9)', color: '#1A1A2E' }}
                      >
                        <IcoStar size={9} />
                        {item.rating}
                      </div>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[12px] font-body font-semibold leading-snug mb-1 truncate" style={{ color: '#1A1A2E' }}>
                        {item.name}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[13px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
                          ${item.price.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-1">
                          <IcoClock size={10} />
                          <span className="text-[10px] font-body" style={{ color: '#9090A8' }}>{item.time}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        <div className="px-4 pt-4 pb-0">
          <SectionHeader title="Takliflar" actionLabel="Barchasi" onAction={onPromos} />
          <div className="flex flex-col gap-3 mb-3">
            {PROMOTIONS.map((p, i) => (
              <OfferCard key={p.id} offer={p} delay={i} onPress={onPromos} />
            ))}
          </div>
        </div>

        {/* All / filtered items */}
        <div className="px-4 pt-4 pb-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
              {query ? `Results for "${query}"` : cat === 'all' ? 'All Items' : CATEGORIES.find(c => c.id === cat)?.label}
            </h2>
            <span className="text-[12px] font-body" style={{ color: '#9090A8' }}>{visible.length} items</span>
          </div>

          {visible.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="text-[56px] mb-3">🔍</div>
              <p className="text-[17px] font-display font-bold mb-1" style={{ color: '#1A1A2E' }}>Nothing found</p>
              <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>
                Try "{query ? 'burger' : 'pizza'}" or browse categories
              </p>
              <button
                className="mt-4 btn-yellow px-6 py-2.5 text-[13px]"
                onClick={() => { setRawQuery(''); setCat('all') }}
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 pb-3">
              {visible.map((item, i) => (
                <ProductCard key={item.id} item={item} onPress={onProduct} delay={i % 6} favs={favSet} onFav={toggleFavorite} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
