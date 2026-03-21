import { useState } from 'react'
import { IcoStar, IcoClock, IcoCheckCircle } from '../components/Icons.jsx'
import { useAppStore } from '../store/useAppStore.js'
import { PRODUCTS } from '../data/data.js'

const STATUS_COLORS = {
  delivered:  { bg: '#ECFDF5', text: '#059669', dot: '#10B981' },
  preparing:  { bg: '#FFF7ED', text: '#D97706', dot: '#F59E0B' },
  ready:      { bg: '#E0F2FE', text: '#2563EB', dot: '#3B82F6' },
  ontheway:   { bg: '#EFF6FF', text: '#2563EB', dot: '#3B82F6' },
  cancelled:  { bg: '#FEF2F2', text: '#DC2626', dot: '#EF4444' },
}

const STATUS_LABELS = {
  delivered: 'Delivered',
  preparing: 'Preparing',
  ready: 'Ready',
  ontheway:  'On the Way',
  cancelled: 'Cancelled',
}

const MOCK_ORDERS = [
  {
    id: 'YG-4821',
    date: 'Today, 11:30 AM',
    status: 'preparing',
    items: [
      { name: 'Double Smash Burger', qty: 1, img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=80&h=80&fit=crop' },
      { name: 'Crispy Fried Chicken', qty: 2, img: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=80&h=80&fit=crop' },
    ],
    total: 39.97,
    eta: '18 min',
  },
  {
    id: 'YG-4790',
    date: 'Yesterday, 7:15 PM',
    status: 'delivered',
    items: [
      { name: 'Margherita Pizza', qty: 1, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=80&h=80&fit=crop' },
      { name: 'Mixed Berry Bowl', qty: 1, img: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=80&h=80&fit=crop' },
    ],
    total: 22.98,
    eta: null,
    rated: false,
  },
  {
    id: 'YG-4755',
    date: 'Jan 14, 1:00 PM',
    status: 'delivered',
    items: [
      { name: 'Spicy Samosa Platter', qty: 2, img: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=80&h=80&fit=crop' },
    ],
    total: 19.98,
    eta: null,
    rated: true,
    rating: 5,
  },
  {
    id: 'YG-4702',
    date: 'Jan 12, 8:45 PM',
    status: 'cancelled',
    items: [
      { name: 'BBQ Chicken Pizza', qty: 1, img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=80&h=80&fit=crop' },
    ],
    total: 15.99,
    eta: null,
  },
]

const FILTER_TABS = ['All', 'Active', 'Delivered', 'Cancelled']

export default function OrdersScreen() {
  const [filter,    setFilter]    = useState('All')
  const [expanded,  setExpanded]  = useState(null)
  const [ratingMap, setRatingMap] = useState({})
  const { orders } = useAppStore()
  const productsMap = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]))

  const merged = [...orders.map((o) => ({
    id: o.id,
    date: 'Bugun',
    status: o.status,
    eta: o.eta,
    total: o.total,
    items: o.items.map((i) => ({ name: productsMap[i.id]?.name || 'Taom', qty: i.qty, img: productsMap[i.id]?.thumb })),
  })), ...MOCK_ORDERS]

  const filtered = merged.filter(o => {
    if (filter === 'All')       return true
    if (filter === 'Active')    return o.status === 'preparing' || o.status === 'ontheway'
    if (filter === 'Delivered') return o.status === 'delivered'
    if (filter === 'Cancelled') return o.status === 'cancelled'
    return true
  })

  return (
    <div className="flex flex-col h-full screen-enter" style={{ background: '#FAFAF5' }}>

      {/* Header */}
      <div className="shrink-0 px-4 pt-5 pb-3 bg-white" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
        <h1 className="text-[22px] font-display font-extrabold mb-1" style={{ color: '#1A1A2E' }}>My Orders 📋</h1>
        <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>Track and manage your orders</p>

        {/* Filter tabs */}
        <div className="flex gap-2 mt-3 scroll-x pb-0.5">
          {FILTER_TABS.map(t => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className="shrink-0 px-4 py-[7px] rounded-full text-[12px] font-body font-semibold border-2 transition-all duration-200"
              style={filter === t ? {
                background: '#FFBE00', borderColor: '#FFBE00', color: '#1A1A2E',
                boxShadow: '0 4px 14px rgba(255,190,0,0.35)',
              } : {
                background: '#fff', borderColor: '#E8E8F0', color: '#9090A8',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Order list */}
      <div className="flex-1 scroll-y px-4 py-4">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="text-[56px] mb-3">📭</div>
            <p className="text-[17px] font-display font-bold mb-1" style={{ color: '#1A1A2E' }}>No orders here</p>
            <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>Orders will appear once you place them</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 pb-4">
            {filtered.map((order, i) => {
              const st    = STATUS_COLORS[order.status]
              const label = STATUS_LABELS[order.status]
              const isOpen = expanded === order.id
              const myRating = ratingMap[order.id]

              return (
                <div
                  key={order.id}
                  className={`bg-white rounded-[20px] overflow-hidden animate-slideUp d${Math.min(i + 1, 8)}`}
                  style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.07)' }}
                >
                  {/* Card header */}
                  <button
                    className="w-full px-4 pt-4 pb-3 flex items-start justify-between text-left"
                    onClick={() => setExpanded(isOpen ? null : order.id)}
                  >
                    <div className="flex-1 pr-3">
                      {/* ID + date */}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[13px] font-body font-bold" style={{ color: '#1A1A2E' }}>
                          Order {order.id}
                        </span>
                        <span
                          className="flex items-center gap-1 px-2 py-[2px] rounded-full text-[10px] font-body font-semibold"
                          style={{ background: st.bg, color: st.text }}
                        >
                          <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: st.dot }} />
                          {label}
                        </span>
                      </div>

                      {/* Stacked item images */}
                      <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                          {order.items.slice(0, 3).map((item, j) => (
                            <img
                              key={j}
                              src={item.img}
                              alt={item.name}
                              className="w-9 h-9 rounded-[10px] object-cover border-2 border-white"
                            />
                          ))}
                        </div>
                        <div>
                          <p className="text-[12px] font-body text-[#555570] leading-snug">
                            {order.items.map(i => `${i.name} ×${i.qty}`).join(', ').slice(0, 38)}
                            {order.items.map(i => i.name).join('').length > 30 ? '…' : ''}
                          </p>
                          <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>{order.date}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className="text-[16px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
                        ${order.total.toFixed(2)}
                      </span>
                      <svg
                        width="16" height="16" viewBox="0 0 24 24" fill="none"
                        stroke="#9090A8" strokeWidth="2.2" strokeLinecap="round"
                        style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </button>

                  {/* ETA tracker for active orders */}
                  {order.status === 'preparing' && (
                    <div className="mx-4 mb-3 p-3 rounded-[14px]" style={{ background: '#FFF7ED' }}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-body font-semibold" style={{ color: '#D97706' }}>
                          ⏱ Estimated delivery
                        </span>
                        <span className="text-[13px] font-display font-bold" style={{ color: '#D97706' }}>
                          {order.eta}
                        </span>
                      </div>
                      {/* Progress bar */}
                      <div className="flex items-center gap-2">
                        {['Confirmed', 'Preparing', 'On Way', 'Delivered'].map((step, si) => (
                          <div key={step} className="flex-1 flex flex-col items-center gap-1">
                            <div className="relative w-full">
                              <div className="h-1.5 rounded-full" style={{ background: si <= 1 ? '#FFBE00' : '#E8E8F0' }} />
                              {si === 1 && (
                                <div
                                  className="absolute -top-1.5 right-0 w-4 h-4 rounded-full border-2 border-white"
                                  style={{ background: '#FFBE00', boxShadow: '0 0 6px rgba(255,190,0,0.6)' }}
                                />
                              )}
                            </div>
                            <span className="text-[8.5px] font-body text-center" style={{ color: si <= 1 ? '#D97706' : '#C8C8D8' }}>
                              {step}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Expanded detail */}
                  {isOpen && (
                    <div className="px-4 pb-4 border-t border-[#F3F3F8] pt-3 animate-slideUp">
                      {order.items.map((item, j) => (
                        <div key={j} className="flex items-center gap-3 mb-2">
                          <img src={item.img} alt={item.name} className="w-10 h-10 rounded-[10px] object-cover" />
                          <span className="flex-1 text-[13px] font-body" style={{ color: '#555570' }}>{item.name}</span>
                          <span className="text-[12px] font-body" style={{ color: '#9090A8' }}>×{item.qty}</span>
                        </div>
                      ))}

                      <div className="flex items-center justify-between pt-2 border-t border-[#F3F3F8]">
                        <span className="text-[12px] font-body" style={{ color: '#9090A8' }}>Total paid</span>
                        <span className="text-[15px] font-display font-bold" style={{ color: '#1A1A2E' }}>
                          ${order.total.toFixed(2)}
                        </span>
                      </div>

                      {/* Rate if delivered & not yet rated */}
                      {order.status === 'delivered' && !order.rated && !myRating && (
                        <div className="mt-3 p-3 rounded-[14px]" style={{ background: '#FAFAF5' }}>
                          <p className="text-[12px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
                            Rate this order
                          </p>
                          <div className="flex gap-2">
                            {[1,2,3,4,5].map(n => (
                              <button
                                key={n}
                                onClick={() => setRatingMap(p => ({ ...p, [order.id]: n }))}
                                className="text-[24px] transition-transform active:scale-125"
                              >
                                ⭐
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {(order.rated || myRating) && (
                        <div className="mt-2 flex items-center gap-1.5">
                          <IcoCheckCircle size={16} />
                          <span className="text-[12px] font-body" style={{ color: '#059669' }}>
                            You rated {myRating || order.rating} ★
                          </span>
                        </div>
                      )}

                      {order.status === 'delivered' && (
                        <button
                          className="btn-yellow w-full py-3 text-[13px] mt-3"
                        >
                          Reorder 🔁
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
