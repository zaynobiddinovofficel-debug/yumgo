import { useAppStore } from '../store/useAppStore.js'
import EmptyState from '../components/common/EmptyState.jsx'

const colors = {
  promo: { bg: 'rgba(255,190,0,0.14)', text: '#B45309' },
  order: { bg: 'rgba(34,197,94,0.12)', text: '#0F9F6E' },
}

export default function NotificationsScreen() {
  const { notifications } = useAppStore()

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="shrink-0 px-4 pt-5 pb-3">
        <h1 className="text-[22px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          Bildirishnomalar
        </h1>
      </div>
      <div className="flex-1 scroll-y px-4 pb-5 flex flex-col gap-3">
        {notifications.length === 0 ? (
          <EmptyState emoji="🔔" title="Bildirishnomalar yo‘q" subtitle="Yangi yangiliklar bu yerda paydo bo‘ladi" />
        ) : (
          notifications.map((n) => {
            const c = colors[n.type] || { bg: '#F3F3F8', text: '#555570' }
            return (
              <div key={n.id} className="rounded-[16px] p-3 shadow-card" style={{ background: '#fff' }}>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-[12px] flex items-center justify-center text-[18px]" style={{ background: c.bg, color: c.text }}>
                    {n.type === 'promo' ? '🏷️' : '🛵'}
                  </div>
                  <div className="flex-1">
                    <p className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>
                      {n.title}
                    </p>
                    <p className="text-[12px] font-body mb-1" style={{ color: '#555570' }}>
                      {n.body}
                    </p>
                    <span className="text-[11px] font-body" style={{ color: '#9090A8' }}>
                      {n.time}
                    </span>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
