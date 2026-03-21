import { useState, useEffect } from 'react'

const STEPS = [
  { icon: '✅', label: 'Order Confirmed',  sub: 'We got your order!' },
  { icon: '👨‍🍳', label: 'Preparing',        sub: 'Chef is cooking...' },
  { icon: '🛵', label: 'On the Way',        sub: 'Rider picked up' },
  { icon: '🏠', label: 'Delivered',         sub: 'Enjoy your meal!' },
]

export default function OrderConfirmScreen({ total, onDone }) {
  const [step,       setStep]       = useState(0)
  const [countdown,  setCountdown]  = useState(18)
  const [confetti,   setConfetti]   = useState(true)

  // Auto-advance steps for demo
  useEffect(() => {
    const t = setTimeout(() => step < 1 && setStep(1), 1200)
    return () => clearTimeout(t)
  }, [])

  // Countdown timer
  useEffect(() => {
    if (countdown <= 0) return
    const t = setInterval(() => setCountdown(c => c - 1), 1000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => setConfetti(false), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="flex flex-col h-full bg-white screen-enter overflow-hidden">

      {/* Confetti burst - decorative circles */}
      {confetti && (
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
          {[...Array(18)].map((_, i) => (
            <div
              key={i}
              className="absolute w-3 h-3 rounded-full"
              style={{
                left:       `${10 + (i * 5.2) % 82}%`,
                top:        `-${8 + (i * 3.7) % 20}%`,
                background: ['#FFBE00','#FF6B35','#22C55E','#3B82F6','#EC4899'][i % 5],
                animation:  `confettiFall ${0.8 + (i * 0.09) % 0.8}s ease-in ${(i * 0.06)}s forwards`,
                opacity:    0,
              }}
            />
          ))}
        </div>
      )}

      <div className="flex-1 scroll-y px-5 pt-8 pb-6 flex flex-col">

        {/* Success icon */}
        <div className="flex flex-col items-center mb-6">
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mb-4 animate-bounceIn"
            style={{ background: 'linear-gradient(135deg, #FFBE00, #FFD12E)', boxShadow: '0 12px 40px rgba(255,190,0,0.45)' }}
          >
            <span className="text-[44px]">🎉</span>
          </div>
          <h1 className="text-[26px] font-display font-black text-center mb-1" style={{ color: '#1A1A2E' }}>
            Order Placed!
          </h1>
          <p className="text-[14px] font-body text-center" style={{ color: '#9090A8' }}>
            Your food is on its way, sit tight!
          </p>
        </div>

        {/* ETA card */}
        <div
          className="flex items-center justify-between p-4 rounded-[20px] mb-5"
          style={{ background: 'linear-gradient(115deg, #FFF7E6, #FFFBF0)', border: '2px solid #FFBE00' }}
        >
          <div>
            <p className="text-[11px] font-body font-semibold tracking-widest uppercase mb-0.5" style={{ color: '#D97706' }}>
              Estimated Arrival
            </p>
            <p className="text-[28px] font-display font-black leading-none" style={{ color: '#1A1A2E' }}>
              {countdown > 0 ? `${countdown} min` : 'Arriving!'}
            </p>
          </div>
          <div className="text-[48px] animate-float select-none">🛵</div>
        </div>

        {/* Order summary */}
        <div
          className="p-4 rounded-[20px] mb-5"
          style={{ background: '#FAFAF5', border: '1px solid #EFEFEF' }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>Order Summary</span>
            <span
              className="text-[11px] font-body font-semibold px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(255,190,0,0.15)', color: '#D97706' }}
            >
              #YG-4822
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-body" style={{ color: '#9090A8' }}>Total paid</span>
            <span className="text-[18px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
              ${total?.toFixed(2) || '0.00'}
            </span>
          </div>
        </div>

        {/* Tracking steps */}
        <p className="text-[13px] font-body font-semibold mb-3" style={{ color: '#1A1A2E' }}>Live Tracking</p>
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-5 top-5 w-0.5 transition-all duration-700"
            style={{
              height: `${(step / (STEPS.length - 1)) * (STEPS.length - 1) * 60}px`,
              background: '#FFBE00',
            }}
          />
          <div
            className="absolute left-5 top-5 w-0.5"
            style={{ height: `${(STEPS.length - 1) * 60}px`, background: '#E8E8F0', zIndex: 0 }}
          />

          {STEPS.map((s, i) => {
            const done    = i < step
            const current = i === step
            return (
              <div key={s.label} className="relative flex items-center gap-4 mb-[28px] z-10">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-[18px] transition-all duration-400"
                  style={done || current ? {
                    background: '#FFBE00',
                    boxShadow: current ? '0 0 0 6px rgba(255,190,0,0.2)' : 'none',
                  } : {
                    background: '#F3F3F8',
                  }}
                >
                  {done ? '✓' : s.icon}
                </div>
                <div>
                  <p
                    className="text-[14px] font-body font-semibold"
                    style={{ color: done || current ? '#1A1A2E' : '#C8C8D8' }}
                  >
                    {s.label}
                  </p>
                  <p className="text-[12px] font-body" style={{ color: current ? '#D97706' : '#C8C8D8' }}>
                    {s.sub}
                  </p>
                </div>
                {current && (
                  <div
                    className="ml-auto px-2.5 py-1 rounded-full text-[10px] font-body font-bold"
                    style={{ background: '#FFF3C4', color: '#D97706' }}
                  >
                    In Progress
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="shrink-0 px-5 pb-6 pt-3" style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <button className="btn-yellow w-full py-4 text-[15px]" onClick={onDone}>
          Back to Menu 🍽️
        </button>
      </div>

      <style>{`
        @keyframes confettiFall {
          from { opacity: 1; transform: translateY(0) rotate(0deg); }
          to   { opacity: 0; transform: translateY(120vh) rotate(540deg); }
        }
      `}</style>
    </div>
  )
}
