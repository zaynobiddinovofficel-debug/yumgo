import StatusTimeline from '../components/common/StatusTimeline.jsx'
import { useAppStore } from '../store/useAppStore.js'
import { PRODUCTS } from '../data/data.js'
import EmptyState from '../components/common/EmptyState.jsx'

export default function TrackingScreen({ onHome }) {
  const { activeOrder, markOrderStep, completeActive } = useAppStore()
  const map = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]))

  if (!activeOrder) {
    return <EmptyState emoji="🛵" title="Aktiv buyurtma yo‘q" subtitle="Yangi buyurtma bering" onAction={onHome} actionLabel="Menyuga qaytish" />
  }

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="shrink-0 px-4 pt-5 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[12px] font-body" style={{ color: '#9090A8' }}>
              Buyurtma raqami
            </p>
            <p className="text-[18px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
              #{activeOrder.id}
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-[11px] font-body font-semibold" style={{ background: '#FFBE00', color: '#1A1A2E' }}>
            {activeOrder.eta}
          </span>
        </div>
      </div>

      <div className="flex-1 scroll-y px-4 pb-5">
        <div className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Jarayon
          </p>
          <StatusTimeline status={activeOrder.status} />
          <div className="flex gap-2 mt-3">
            <button className="flex-1 btn-yellow py-3 text-[13px]" onClick={() => markOrderStep('ready')}>
              Tayyor
            </button>
            <button className="flex-1 btn-ghost py-3 text-[13px]" onClick={completeActive}>
              Yakunlash
            </button>
          </div>
        </div>

        <div className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Buyurtma tarkibi
          </p>
          <div className="flex flex-col gap-3">
            {activeOrder.items.map((i) => {
              const p = map[i.id]
              return (
                <div key={i.id} className="flex items-center gap-3">
                  <img src={p.thumb} alt={p.name} className="w-12 h-12 rounded-[12px] object-cover" />
                  <div className="flex-1">
                    <p className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>
                      {p.name}
                    </p>
                    <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>
                      {i.qty} × ${p.price.toFixed(2)}
                    </p>
                  </div>
                  <span className="text-[13px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
                    ${(p.price * i.qty).toFixed(2)}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white rounded-[18px] p-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Qo‘llab-quvvatlash
          </p>
          <div className="flex gap-2">
            <button className="flex-1 btn-yellow py-3 text-[13px]">Chat</button>
            <button className="flex-1 btn-ghost py-3 text-[13px]">Qo‘ng‘iroq</button>
          </div>
        </div>
      </div>
    </div>
  )
}
