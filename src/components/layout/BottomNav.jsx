import { useLocation, useNavigate } from 'react-router-dom'
import { Home, Grid, ShoppingBag, Clock3, User } from 'lucide-react'

const icons = {
  home: Home,
  categories: Grid,
  cart: ShoppingBag,
  orders: Clock3,
  profile: User,
}

export default function BottomNav({ items, cartCount = 0 }) {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <nav className="fixed left-0 right-0 bottom-3 flex justify-center z-30">
      <div className="bg-white/95 glass rounded-3xl shadow-[0_12px_40px_rgba(0,0,0,0.12)] px-3 py-2 flex gap-2 border border-yellow-50">
        {items.map((item) => {
          const active = location.pathname.startsWith(item.path)
          const Icon = icons[item.id]
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`relative flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-200 ${
                active ? 'bg-gradient-to-b from-amber-400 to-amber-300 text-black shadow-md shadow-amber-200' : 'text-slate-600'
              }`}
            >
              <Icon size={22} strokeWidth={2.1} />
              <span className="text-[11px] font-semibold">{item.label}</span>
              {item.id === 'cart' && cartCount > 0 && (
                <span className="absolute -top-1 -right-0 h-5 min-w-[20px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
