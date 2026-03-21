import { useState, useMemo } from 'react'
import { IcoMinus, IcoPlus } from '../components/Icons.jsx'
import { useAppStore } from '../store/useAppStore.js'
import { PRODUCTS } from '../data/data.js'

const PROMOS = ['YUMGO20', 'FIRST30', 'SAVE10']

export default function CartScreen({ onCheckout }) {
  const { cart, updateQty } = useAppStore()
  const [promo,      setPromo]      = useState('')
  const [promoApply, setPromoApply] = useState(null)
  const [promoErr,   setPromoErr]   = useState(false)

  const map = useMemo(() => Object.fromEntries(PRODUCTS.map((p) => [p.id, p])), [])
  const subtotal  = cart.reduce((s, i) => s + (map[i.id]?.price || 0) * i.qty, 0)
  const discount  = promoApply ? subtotal * 0.2 : 0
  const delivery  = subtotal > 0 ? 2.99 : 0
  const total     = subtotal - discount + delivery

  function applyPromo() {
    if (PROMOS.includes(promo.toUpperCase())) {
      setPromoApply(promo)
      setPromoErr(false)
    } else {
      setPromoErr(true)
      setTimeout(() => setPromoErr(false), 1800)
    }
  }

  if (!cart.length) return (
    <div className="flex flex-col items-center justify-center h-full pb-20 px-6 text-center screen-enter">
      <div
        className="w-24 h-24 rounded-[28px] flex items-center justify-center mb-5 text-[48px]"
        style={{ background: 'linear-gradient(135deg, #FFF3C4, #FFE066)', boxShadow: '0 8px 24px rgba(255,190,0,0.25)' }}
      >
        🛒
      </div>
      <h2 className="text-[22px] font-display font-extrabold mb-2" style={{ color: '#1A1A2E' }}>
        Cart is Empty
      </h2>
      <p className="text-[14px] font-body leading-relaxed" style={{ color: '#9090A8' }}>
        Looks like you haven't added<br />anything yet. Let's fix that!
      </p>
    </div>
  )

  return (
    <div className="flex flex-col h-full screen-enter" style={{ background: '#FAFAF5' }}>

      {/* Header */}
      <div className="shrink-0 px-4 pt-5 pb-3 bg-white" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
        <h1 className="text-[22px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>My Cart 🛒</h1>
        <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>
          {cart.reduce((s, i) => s + i.qty, 0)} items · ${subtotal.toFixed(2)}
        </p>
      </div>

      <div className="flex-1 scroll-y px-4 py-4">

        {/* Cart items */}
        <div className="flex flex-col gap-3 mb-4">
          {cart.map((item) => {
            const base = map[item.id]
            return (
              <div
                key={item.id}
                className="bg-white rounded-[18px] p-3 flex items-center gap-3 animate-slideUp"
                style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}
              >
                <img
                  src={base.thumb}
                  alt={base.name}
                  className="w-[62px] h-[62px] rounded-[14px] object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-body font-semibold truncate mb-0.5" style={{ color: '#1A1A2E' }}>
                    {base.name}
                  </p>
                  <p className="text-[14px] font-display font-extrabold" style={{ color: '#FFBE00' }}>
                    ${(base.price * item.qty).toFixed(2)}
                  </p>
                </div>
                {/* Qty stepper */}
                <div
                  className="flex items-center gap-2 p-1 rounded-[12px]"
                  style={{ background: '#F3F3F8' }}
                >
                  <button
                    className="qty-btn w-8 h-8 rounded-[9px] flex items-center justify-center"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    style={{ background: item.qty === 1 ? '#FFE0E0' : '#fff' }}
                  >
                    {item.qty === 1
                      ? <span className="text-[13px]">🗑️</span>
                      : <IcoMinus size={14} />
                    }
                  </button>
                  <span className="text-[14px] font-display font-extrabold w-5 text-center" style={{ color: '#1A1A2E' }}>
                    {item.qty}
                  </span>
                  <button
                    className="qty-btn w-8 h-8 rounded-[9px] bg-white flex items-center justify-center"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                  >
                    <IcoPlus size={14} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {/* Promo code */}
        <div className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2.5" style={{ color: '#1A1A2E' }}>
            🏷️ Promo Code
          </p>
          {promoApply ? (
            <div className="flex items-center gap-2 p-2.5 rounded-[12px]" style={{ background: 'rgba(34,197,94,0.08)', border: '1.5px solid #22C55E' }}>
              <span className="text-[16px]">✅</span>
              <span className="flex-1 text-[13px] font-body font-semibold" style={{ color: '#059669' }}>
                "{promoApply}" applied — 20% off!
              </span>
              <button onClick={() => setPromoApply(null)} className="text-[11px] font-body" style={{ color: '#9090A8' }}>
                Remove
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                value={promo}
                onChange={e => setPromo(e.target.value.toUpperCase())}
                placeholder="Enter code (try YUMGO20)"
                className="flex-1 bg-[#F3F3F8] rounded-[12px] px-3 py-2.5 text-[13px] font-body outline-none placeholder-[#C8C8D8]"
                style={{
                  color: '#1A1A2E',
                  border: promoErr ? '2px solid #EF4444' : '2px solid transparent',
                  transition: 'border-color 0.2s',
                }}
              />
              <button
                className="btn-yellow px-4 py-2.5 text-[13px] rounded-[12px]"
                onClick={applyPromo}
              >
                Apply
              </button>
            </div>
          )}
          {promoErr && (
            <p className="text-[11px] font-body mt-1.5" style={{ color: '#EF4444' }}>
              Invalid promo code. Try YUMGO20
            </p>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-3" style={{ color: '#1A1A2E' }}>Order Summary</p>
          {[
            { label: 'Subtotal',  val: `$${subtotal.toFixed(2)}`, color: '#555570' },
            promoApply && { label: 'Discount (20%)', val: `-$${discount.toFixed(2)}`, color: '#22C55E' },
            { label: 'Delivery',  val: `$${delivery.toFixed(2)}`, color: '#555570' },
          ].filter(Boolean).map(row => (
            <div key={row.label} className="flex items-center justify-between mb-2">
              <span className="text-[13px] font-body" style={{ color: '#9090A8' }}>{row.label}</span>
              <span className="text-[13px] font-body font-semibold" style={{ color: row.color }}>{row.val}</span>
            </div>
          ))}
          <div className="h-px bg-[#F3F3F8] my-2" />
          <div className="flex items-center justify-between">
            <span className="text-[14px] font-body font-bold" style={{ color: '#1A1A2E' }}>Total</span>
            <span className="text-[20px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
              ${total.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Delivery info */}
        <div
          className="flex items-center gap-3 p-3.5 rounded-[16px] mb-2"
          style={{ background: 'rgba(255,190,0,0.08)', border: '1.5px solid rgba(255,190,0,0.25)' }}
        >
          <span className="text-[20px]">📍</span>
          <div className="flex-1">
            <p className="text-[12px] font-body font-semibold" style={{ color: '#1A1A2E' }}>
              14 Rue du Faubourg, Paris
            </p>
            <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>Estimated: 18–25 min</p>
          </div>
          <button className="text-[11px] font-body font-semibold" style={{ color: '#FFBE00' }}>Change</button>
        </div>

        <div className="h-2" />
      </div>

      {/* Checkout button */}
      <div className="shrink-0 px-4 pb-5 pt-3 bg-white" style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <button
          className="btn-yellow w-full py-4 text-[15px] flex items-center justify-center gap-3"
          onClick={() => onCheckout && onCheckout(total)}
        >
          <span>Place Order</span>
          <span
            className="px-3 py-1 rounded-full text-[13px] font-body font-bold"
            style={{ background: 'rgba(26,26,46,0.1)' }}
          >
            ${total.toFixed(2)}
          </span>
          <span>🚀</span>
        </button>
      </div>
    </div>
  )
}
