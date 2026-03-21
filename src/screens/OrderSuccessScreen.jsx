import StatusTimeline from '../components/common/StatusTimeline.jsx'
import { IcoCheckCircle } from '../components/Icons.jsx'

export default function OrderSuccessScreen({ orderId, total, onTrack, onHome }) {
  return (
    <div className="flex flex-col h-full bg-white screen-enter overflow-hidden">
      <div className="flex-1 scroll-y px-5 pt-8 pb-6 flex flex-col">
        <div className="flex flex-col items-center mb-6">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-4 animate-bounceIn"
            style={{ background: 'linear-gradient(135deg, #FFBE00, #FFD12E)', boxShadow: '0 12px 40px rgba(255,190,0,0.45)' }}
          >
            <span className="text-[44px]">🎉</span>
          </div>
          <h1 className="text-[26px] font-display font-black text-center mb-1" style={{ color: '#1A1A2E' }}>
            Buyurtma qabul qilindi!
          </h1>
          <p className="text-[14px] font-body text-center" style={{ color: '#9090A8' }}>
            #{orderId} tayyorlanmoqda. Taxminan 18-25 daqiqa.
          </p>
        </div>

        <div
          className="flex items-center justify-between p-4 rounded-[20px] mb-5"
          style={{ background: 'linear-gradient(115deg, #FFF7E6, #FFFBF0)', border: '2px solid #FFBE00' }}
        >
          <div>
            <p className="text-[11px] font-body font-semibold tracking-widest uppercase mb-0.5" style={{ color: '#D97706' }}>
              Buyurtma raqami
            </p>
            <p className="text-[18px] font-display font-black leading-none" style={{ color: '#1A1A2E' }}>
              {orderId}
            </p>
            <p className="text-[13px] font-body font-semibold mt-2" style={{ color: '#1A1A2E' }}>
              Jami: ${total?.toFixed(2) ?? '0.00'}
            </p>
          </div>
          <div className="text-[42px] animate-float select-none">🛵</div>
        </div>

        <StatusTimeline status="preparing" />
      </div>

      <div className="shrink-0 px-5 pb-6 pt-3" style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <div className="flex gap-2">
          <button
            className="flex-1 btn-yellow py-4 text-[15px]"
            onClick={onTrack}
          >
            Kuzatish
          </button>
          <button
            className="flex-1 btn-ghost py-4 text-[15px]"
            onClick={onHome}
          >
            Bosh sahifa
          </button>
        </div>
      </div>
    </div>
  )
}
