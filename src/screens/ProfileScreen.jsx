import { useState } from 'react'
import { USER } from '../data/data.js'
import { IcoCheckCircle } from '../components/Icons.jsx'
import LanguageSwitcher from '../components/common/LanguageSwitcher.jsx'

const MENU_ROWS = [
  { icon: '📍', label: 'Delivery Addresses', sub: '2 saved addresses' },
  { icon: '💳', label: 'Payment Methods',    sub: '•••• 4242 · Visa' },
  { icon: '🎁', label: 'Promos & Rewards',   sub: '3 active coupons', badge: '3' },
  { icon: '🔔', label: 'Notifications',      sub: 'Push & email on', toggle: true },
  { icon: '🌍', label: 'Language',            sub: 'Tilni tanlang', lang: true },
  { icon: '🔒', label: 'Privacy & Security',  sub: 'Password, 2FA' },
  { icon: '💬', label: 'Help & Support',      sub: 'Chat, FAQ' },
  { icon: '⭐', label: 'Rate the App',        sub: 'Tell us how we\'re doing' },
]

const STATS = [
  { value: '24',    label: 'Orders' },
  { value: '$312',  label: 'Spent' },
  { value: '4.9★',  label: 'Avg Rating' },
]

export default function ProfileScreen({ onFeedback, onRestaurant, onNotifications }) {
  const [notifOn,  setNotifOn]  = useState(true)
  const [editMode, setEditMode] = useState(false)
  const [name,     setName]     = useState(USER.name)

  return (
    <div className="flex flex-col h-full screen-enter" style={{ background: '#FAFAF5' }}>

      {/* Header */}
      <div className="shrink-0 px-4 pt-5 pb-4 bg-white" style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[22px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>Profile 👤</h1>
          <button
            className="px-3 py-1.5 rounded-full text-[12px] font-body font-semibold border-2 transition-all"
            style={editMode
              ? { background: '#FFBE00', borderColor: '#FFBE00', color: '#1A1A2E' }
              : { background: '#fff', borderColor: '#E8E8F0', color: '#9090A8' }
            }
            onClick={() => setEditMode(e => !e)}
          >
            {editMode ? '✓ Save' : 'Edit'}
          </button>
        </div>

        {/* Avatar + name */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={USER.avatar}
              alt={name}
              className="w-16 h-16 rounded-[18px] object-cover"
              style={{ border: '3px solid #FFBE00', boxShadow: '0 4px 16px rgba(255,190,0,0.3)' }}
            />
            {editMode && (
              <div
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-[12px]"
                style={{ background: '#FFBE00', boxShadow: '0 2px 8px rgba(255,190,0,0.4)' }}
              >
                📷
              </div>
            )}
          </div>

          <div className="flex-1">
            {editMode ? (
              <input
                value={name}
                onChange={e => setName(e.target.value)}
                className="text-[18px] font-display font-extrabold bg-[#F3F3F8] px-3 py-1.5 rounded-[10px] outline-none w-full mb-1"
                style={{ color: '#1A1A2E' }}
              />
            ) : (
              <p className="text-[18px] font-display font-extrabold mb-0.5" style={{ color: '#1A1A2E' }}>
                {name}
              </p>
            )}
            <p className="text-[13px] font-body" style={{ color: '#9090A8' }}>jordan@email.com</p>
            <div className="flex items-center gap-1.5 mt-1">
              <span
                className="flex items-center gap-1 px-2 py-[2px] rounded-full text-[10px] font-body font-semibold"
                style={{ background: 'rgba(255,190,0,0.15)', color: '#D97706' }}
              >
                ⭐ Gold Member
              </span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div
          className="flex items-center justify-around mt-4 py-3 rounded-[16px]"
          style={{ background: '#FAFAF5', border: '1px solid #EFEFEF' }}
        >
          {STATS.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center">
              <span className="text-[18px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>{s.value}</span>
              <span className="text-[11px] font-body" style={{ color: '#9090A8' }}>{s.label}</span>
              {i < STATS.length - 1 && <div className="absolute h-8 w-px bg-[#E8E8F0]" style={{ transform: `translateX(${(i + 1) * 33}vw)` }} />}
            </div>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 scroll-y px-4 py-4">

        {/* Promo banner */}
        <div
          className="relative flex items-center gap-3 p-4 rounded-[20px] mb-4 overflow-hidden"
          style={{ background: 'linear-gradient(115deg, #FFBE00, #FFD12E)' }}
        >
          <div className="absolute -right-4 -bottom-4 text-[70px] pointer-events-none select-none opacity-30">🎟️</div>
          <div className="w-10 h-10 rounded-[12px] bg-white/30 flex items-center justify-center text-[22px] shrink-0">
            🎁
          </div>
          <div>
            <p className="text-[14px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
              You have 3 rewards!
            </p>
            <p className="text-[12px] font-body" style={{ color: 'rgba(26,26,46,0.65)' }}>
              Tap to view your available coupons
            </p>
          </div>
        </div>

        {/* Settings list */}
        <div className="bg-white rounded-[20px] overflow-hidden" style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.06)' }}>
          {MENU_ROWS.map((row, i) => (
            <button
              key={row.label}
              className="w-full flex items-center gap-3.5 px-4 py-3.5 text-left"
              style={{ borderBottom: i < MENU_ROWS.length - 1 ? '1px solid #F5F5FA' : 'none' }}
            >
              <div
                className="w-10 h-10 rounded-[12px] flex items-center justify-center text-[18px] shrink-0"
                style={{ background: '#FAFAF5' }}
              >
                {row.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>{row.label}</p>
                <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>{row.sub}</p>
              </div>

              {row.lang ? (
                <LanguageSwitcher />
              ) : row.toggle ? (
                <div
                  className="relative w-11 h-6 rounded-full transition-all duration-300 shrink-0"
                  style={{ background: notifOn ? '#FFBE00' : '#E8E8F0' }}
                  onClick={e => { e.stopPropagation(); setNotifOn(n => !n) }}
                >
                  <div
                    className="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300"
                    style={{ left: notifOn ? 'calc(100% - 20px)' : '4px' }}
                  />
                </div>
              ) : row.badge ? (
                <span
                  className="w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-body font-bold shrink-0"
                  style={{ background: '#FFBE00', color: '#1A1A2E' }}
                >
                  {row.badge}
                </span>
              ) : row.label === 'Promos & Rewards' ? (
                <span className="text-[11px] font-body font-semibold" style={{ color: '#FFBE00' }}>Ko‘rish</span>
              ) : row.label === 'Help & Support' ? (
                <span className="text-[11px] font-body font-semibold" style={{ color: '#FFBE00' }}>Chat</span>
              ) : row.label === 'Rate the App' ? (
                <button className="px-3 py-1 rounded-full text-[11px] font-body font-semibold" style={{ background: '#FFBE00', color: '#1A1A2E' }} onClick={onFeedback}>
                  Fikr
                </button>
              ) : row.label === 'Notifications' ? (
                <button className="text-[11px] font-body" style={{ color: '#FFBE00' }} onClick={onNotifications}>Ko‘rish</button>
              ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#C8C8D8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 6l6 6-6 6" />
                </svg>
              )}
            </button>
          ))}
        </div>

        {/* Log out */}
        <button
          className="w-full py-3.5 rounded-[16px] mt-4 text-[14px] font-body font-semibold border-2 transition-all"
          style={{ borderColor: '#FFE0E0', color: '#EF4444', background: '#FEF2F2' }}
        >
          Sign Out
        </button>

        <div className="h-4" />
      </div>
    </div>
  )
}
