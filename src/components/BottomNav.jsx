import { IcoHome, IcoCart, IcoProfile } from './Icons.jsx'

function IcoOrders2({ active }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke={active ? '#1A1A2E' : '#9090A8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2.5"/>
      <path d="M9 7h6M9 11h6M9 15h4"/>
    </svg>
  )
}

const TABS = [
  { id: 'home',       label: 'Home',       Icon: IcoHome },
  { id: 'categories', label: 'Menu',       Icon: IcoOrders2 },
  { id: 'cart',       label: 'Cart',       Icon: IcoCart, isCart: true },
  { id: 'orders',     label: 'Orders',     Icon: IcoOrders2 },
  { id: 'profile',    label: 'Profile',    Icon: IcoProfile },
]

export default function BottomNav({ active, onNav, cartCount }) {
  return (
    <div
      className="bottom-nav absolute inset-x-0 bottom-0 z-50 rounded-t-[24px]"
      style={{ height: 68 }}
    >
      <div className="flex items-center justify-around h-full px-2">
        {TABS.map(({ id, label, Icon, isCart }) => {
          const on = active === id
          return (
            <button
              key={id}
              onClick={() => onNav(id)}
              className="relative flex flex-col items-center gap-[3px] px-3 py-1"
            >
              {on ? (
                <div
                  className="w-11 h-11 rounded-[14px] flex items-center justify-center"
                  style={{ background: '#FFBE00', boxShadow: '0 4px 16px rgba(255,190,0,0.4)' }}
                >
                  <Icon active />
                </div>
              ) : (
                <div className="w-11 h-11 flex items-center justify-center">
                  <Icon />
                </div>
              )}
              <span
                className="text-[9.5px] font-body font-semibold transition-colors"
                style={{ color: on ? '#FFBE00' : '#9090A8' }}
              >
                {label}
              </span>
              {isCart && cartCount > 0 && (
                <span
                  className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] rounded-full text-[9px] font-body font-bold flex items-center justify-center px-1"
                  style={{ background: '#FF4757', color: '#fff' }}
                >
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
