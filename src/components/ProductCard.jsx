import { useState } from 'react'
import { IcoHeart, IcoStar, IcoFire } from './Icons.jsx'

export default function ProductCard({ item, onPress, delay = 0, favs, onFav }) {
  const isFav = favs.has(item.id)
  const [popping, setPopping] = useState(false)

  function toggleFav(e) {
    e.stopPropagation()
    setPopping(true)
    onFav(item.id)
    setTimeout(() => setPopping(false), 320)
  }

  return (
    <div
      className={`product-card animate-slideUp d${delay + 1} cursor-pointer`}
      onClick={() => onPress(item)}
    >
      {/* Image */}
      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[20px_20px_0_0]">
        <img
          src={item.thumb}
          alt={item.name}
          loading="lazy"
          className="w-full h-full object-cover"
          style={{ transition: 'transform 0.4s ease' }}
        />
        {/* overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

        {/* favourite */}
        <button
          className={`fav-btn absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center ${popping ? 'pop' : ''} ${isFav ? 'on' : ''}`}
          onClick={toggleFav}
        >
          <IcoHeart filled={isFav} size={16} />
        </button>

        {/* tag badge */}
        {item.tags?.[0] && (
          <div
            className="absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-[3px] rounded-full text-[10px] font-body font-semibold"
            style={{ background: '#FFBE00', color: '#1A1A2E' }}
          >
            <IcoFire size={10} />
            {item.tags[0]}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-3">
        <p className="text-[13px] font-body font-semibold leading-snug mb-1 truncate" style={{ color: '#1A1A2E' }}>
          {item.name}
        </p>

        {/* meta */}
        <div className="flex items-center gap-1.5 mb-2">
          <IcoStar size={11} />
          <span className="text-[11px] font-body font-semibold" style={{ color: '#1A1A2E' }}>{item.rating}</span>
          <span className="text-[11px] font-body" style={{ color: '#9090A8' }}>· {item.cal} cal</span>
        </div>

        {/* price row */}
        <div className="flex items-center justify-between">
          <span className="text-[15px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
            ${item.price.toFixed(2)}
          </span>
          <div
            className="w-7 h-7 rounded-[9px] flex items-center justify-center"
            style={{ background: '#FFBE00' }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" strokeWidth="2.8" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  )
}
