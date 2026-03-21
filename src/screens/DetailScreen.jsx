import { useState } from 'react'
import { IcoBack, IcoHeart, IcoStar, IcoClock, IcoFire, IcoCheckCircle } from '../components/Icons.jsx'
import { useAppStore } from '../store/useAppStore.js'

const SIZES  = ['Small', 'Medium', 'Large']
const EXTRAS = ['Extra Sauce', 'Add Cheese', 'No Onions', 'Extra Crispy']

export default function DetailScreen({ item, onBack }) {
  const [qty,      setQty]      = useState(1)
  const [size,     setSize]     = useState('Medium')
  const [extras,   setExtras]   = useState(new Set())
  const [added,    setAdded]    = useState(false)
  const [cartAnim, setCartAnim] = useState(false)
  const { favorites, toggleFavorite, addToCart } = useAppStore()
  const isFav = new Set(favorites).has(item.id)

  function toggleExtra(e) {
    setExtras(prev => {
      const n = new Set(prev)
      n.has(e) ? n.delete(e) : n.add(e)
      return n
    })
  }

  function handleAdd() {
    addToCart(item, qty, '', Array.from(extras))
    setAdded(true)
    setCartAnim(true)
    setTimeout(() => setCartAnim(false), 520)
    setTimeout(() => setAdded(false), 1800)
  }

  const total = (item.price * qty).toFixed(2)

  return (
    <div className="flex flex-col h-full bg-white screen-enter">

      {/* ── TOP BAR ─────────────────────────────── */}
      <div className="flex items-center justify-between px-4 pt-5 pb-3 shrink-0">
        <button
          className="w-10 h-10 rounded-[13px] flex items-center justify-center"
          style={{ background: '#F3F3F8' }}
          onClick={onBack}
        >
          <IcoBack size={19} />
        </button>

        <span className="text-[16px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          Details
        </span>

          <button
            className={`w-10 h-10 rounded-[13px] flex items-center justify-center ${isFav ? 'pop' : ''}`}
            style={{ background: '#FFF3F4' }}
            onClick={() => toggleFavorite(item.id)}
          >
          <IcoHeart filled={isFav} size={18} />
        </button>
      </div>

      {/* ── SCROLLABLE CONTENT ──────────────────── */}
      <div className="flex-1 scroll-y px-4 pb-4">

        {/* Hero image */}
        <div
          className="relative w-full rounded-[24px] overflow-hidden mb-5"
          style={{
            height: 220,
            background: 'linear-gradient(160deg, #FFF3C4 0%, #FAFAF5 100%)',
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
          {/* Tags */}
          <div className="absolute bottom-3 left-3 flex gap-1.5">
            {item.tags.map(t => (
              <span
                key={t}
                className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-body font-bold"
                style={{ background: '#FFBE00', color: '#1A1A2E' }}
              >
                <IcoFire size={10} />{t}
              </span>
            ))}
          </div>
        </div>

        {/* Title + price */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 pr-4">
            <h1 className="text-[22px] font-display font-black leading-tight mb-1" style={{ color: '#1A1A2E' }}>
              {item.name}
            </h1>
          </div>
          <div className="text-[22px] font-display font-black shrink-0" style={{ color: '#FFBE00' }}>
            ${item.price.toFixed(2)}
          </div>
        </div>

        {/* Meta row */}
        <div
          className="flex items-center justify-around p-3 rounded-[16px] mb-4"
          style={{ background: '#FAFAF5', border: '1px solid #EFEFEF' }}
        >
          <MetaBadge icon={<IcoStar size={14} />} label={`${item.rating}`} sub="Rating" />
          <div className="w-px h-8 bg-[#E8E8F0]" />
          <MetaBadge icon={<span className="text-[14px]">🔥</span>} label={`${item.cal}`} sub="Calories" />
          <div className="w-px h-8 bg-[#E8E8F0]" />
          <MetaBadge icon={<IcoClock size={14} />} label={item.time} sub="Delivery" />
          <div className="w-px h-8 bg-[#E8E8F0]" />
          <MetaBadge icon={<span className="text-[14px]">💬</span>} label={`${item.reviews}`} sub="Reviews" />
        </div>

        {/* Description */}
        <div className="mb-4">
          <h3 className="text-[14px] font-body font-bold mb-1.5" style={{ color: '#1A1A2E' }}>Description</h3>
          <p className="text-[13px] font-body leading-relaxed" style={{ color: '#9090A8' }}>
            {item.desc}
          </p>
        </div>

        {/* Size */}
        <div className="mb-4">
          <h3 className="text-[14px] font-body font-bold mb-2" style={{ color: '#1A1A2E' }}>Choose Size</h3>
          <div className="flex gap-2">
            {SIZES.map(s => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className="flex-1 py-2.5 rounded-[12px] text-[12px] font-body font-semibold border-2 transition-all duration-200"
                style={size === s ? {
                  background: '#FFBE00', borderColor: '#FFBE00', color: '#1A1A2E',
                  boxShadow: '0 4px 14px rgba(255,190,0,0.35)',
                } : {
                  background: '#fff', borderColor: '#E8E8F0', color: '#9090A8',
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Extras */}
        <div className="mb-4">
          <h3 className="text-[14px] font-body font-bold mb-2" style={{ color: '#1A1A2E' }}>Customise</h3>
          <div className="grid grid-cols-2 gap-2">
            {EXTRAS.map(e => {
              const on = extras.has(e)
              return (
                <button
                  key={e}
                  onClick={() => toggleExtra(e)}
                  className="flex items-center gap-2 p-2.5 rounded-[12px] border-2 transition-all duration-200 text-left"
                  style={on ? {
                    borderColor: '#FFBE00', background: 'rgba(255,190,0,0.08)',
                  } : {
                    borderColor: '#E8E8F0', background: '#fff',
                  }}
                >
                  <div
                    className="w-5 h-5 rounded-[6px] flex items-center justify-center shrink-0 transition-all"
                    style={{ background: on ? '#FFBE00' : '#F3F3F8' }}
                  >
                    {on && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-[12px] font-body font-semibold" style={{ color: on ? '#1A1A2E' : '#9090A8' }}>
                    {e}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Quantity */}
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-[14px] font-body font-bold" style={{ color: '#1A1A2E' }}>Quantity</h3>
          <div
            className="flex items-center gap-3 p-1 rounded-[14px]"
            style={{ background: '#F3F3F8' }}
          >
            <button
              className="qty-btn w-9 h-9 rounded-[11px] flex items-center justify-center text-[18px] font-bold"
              onClick={() => setQty(q => Math.max(1, q - 1))}
              style={{ color: '#1A1A2E' }}
            >
              −
            </button>
            <span className="text-[16px] font-display font-extrabold w-5 text-center" style={{ color: '#1A1A2E' }}>
              {qty}
            </span>
            <button
              className="qty-btn w-9 h-9 rounded-[11px] flex items-center justify-center text-[18px] font-bold"
              onClick={() => setQty(q => q + 1)}
              style={{ color: '#1A1A2E' }}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* ── ADD TO CART ─────────────────────────── */}
      <div
        className="shrink-0 px-4 pb-5 pt-3 bg-white"
        style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}
      >
        <button
          className={`btn-yellow w-full py-[15px] text-[15px] flex items-center justify-center gap-3 ${cartAnim ? 'cart-pulse' : ''}`}
          onClick={handleAdd}
        >
          {added ? (
            <>
              <IcoCheckCircle size={20} />
              <span>Added to Cart!</span>
            </>
          ) : (
            <>
              <span>🛒 Add to Cart</span>
              <span
                className="px-3 py-1 rounded-full text-[13px] font-body font-bold"
                style={{ background: 'rgba(26,26,46,0.12)' }}
              >
                ${total}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}

function MetaBadge({ icon, label, sub }) {
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="flex items-center gap-1">
        {icon}
        <span className="text-[13px] font-body font-bold" style={{ color: '#1A1A2E' }}>{label}</span>
      </div>
      <span className="text-[10px] font-body" style={{ color: '#9090A8' }}>{sub}</span>
    </div>
  )
}
