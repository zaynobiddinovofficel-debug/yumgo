export default function WelcomeScreen({ onStart }) {
  return (
    <div className="flex flex-col h-full overflow-hidden bg-white screen-enter">

      {/* ── YELLOW HERO ──────────────────────────── */}
      <div
        className="relative flex flex-col items-center pt-14 pb-0 overflow-hidden shrink-0"
        style={{
          background: 'linear-gradient(160deg, #FFD12E 0%, #FFBE00 55%, #FF9800 100%)',
          borderRadius: '0 0 44% 44% / 0 0 56px 56px',
          minHeight: '62%',
        }}
      >
        {/* Hero blob glow */}
        <div className="absolute inset-0 hero-blob pointer-events-none" />

        {/* Decorative rings */}
        <div className="absolute top-8 left-6 w-24 h-24 rounded-full border-2 border-white/20 pointer-events-none" />
        <div className="absolute bottom-10 right-4 w-16 h-16 rounded-full border-2 border-white/15 pointer-events-none" />
        <div className="absolute top-6 right-10 w-8 h-8 rounded-full bg-white/15 pointer-events-none" />

        {/* Logo */}
        <div className="animate-slideUp flex items-center gap-2 mb-6">
          <div
            className="w-9 h-9 rounded-[12px] flex items-center justify-center shadow-md"
            style={{ background: '#1A1A2E' }}
          >
            <span className="text-[18px]">🍔</span>
          </div>
          <span className="text-[22px] font-display font-black tracking-tight" style={{ color: '#1A1A2E' }}>
            YumGo
          </span>
        </div>

        {/* Floating badges */}
        <div className="relative w-full flex justify-center animate-bounceIn" style={{ animationDelay: '0.2s' }}>
          {/* Left badge */}
          <div
            className="absolute left-6 top-8 bg-white rounded-2xl px-3 py-2 shadow-card text-center z-10 animate-float"
            style={{ animationDelay: '0.4s' }}
          >
            <div className="text-[18px] mb-0.5">⚡</div>
            <div className="text-[10px] font-body font-bold" style={{ color: '#1A1A2E' }}>Fast</div>
            <div className="text-[9px] font-body" style={{ color: '#9090A8' }}>Delivery</div>
          </div>

          {/* Right badge */}
          <div
            className="absolute right-6 top-4 bg-white rounded-2xl px-3 py-2 shadow-card text-center z-10 animate-float"
            style={{ animationDelay: '0.7s' }}
          >
            <div className="text-[18px] mb-0.5">⭐</div>
            <div className="text-[10px] font-body font-bold" style={{ color: '#1A1A2E' }}>4.9</div>
            <div className="text-[9px] font-body" style={{ color: '#9090A8' }}>Rating</div>
          </div>

          {/* Bottom badge */}
          <div
            className="absolute right-12 bottom-2 bg-white rounded-2xl px-3 py-2 shadow-card flex items-center gap-1.5 z-10 animate-float"
            style={{ animationDelay: '1s' }}
          >
            <span className="text-[14px]">🛡️</span>
            <div>
              <div className="text-[10px] font-body font-bold leading-none" style={{ color: '#1A1A2E' }}>Safe</div>
              <div className="text-[9px] font-body leading-none" style={{ color: '#9090A8' }}>Hygiene</div>
            </div>
          </div>

          {/* Hero food image */}
          <div
            className="relative z-20 w-[220px] h-[220px] rounded-full flex items-center justify-center"
            style={{
              background: 'rgba(255,255,255,0.18)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.18)',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=400&fit=crop&crop=center"
              alt="Burger"
              className="w-[200px] h-[200px] rounded-full object-cover shadow-card-lg"
              style={{ border: '4px solid rgba(255,255,255,0.6)' }}
            />
          </div>
        </div>
      </div>

      {/* ── WHITE LOWER SECTION ──────────────────── */}
      <div className="flex-1 bg-white flex flex-col justify-center px-7 pt-8 pb-6">
        {/* Pill indicator */}
        <div className="flex justify-center mb-5">
          <div className="flex gap-1.5">
            <div className="w-6 h-1.5 rounded-full" style={{ background: '#FFBE00' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#E0E0EC' }} />
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#E0E0EC' }} />
          </div>
        </div>

        <div className="animate-slideUp" style={{ animationDelay: '0.15s' }}>
          <h1
            className="text-[30px] font-display font-black leading-tight text-center mb-3"
            style={{ color: '#1A1A2E' }}
          >
            Food That Feels<br />
            <span style={{ color: '#FFBE00' }}>Just Right...</span>
          </h1>
          <p className="text-[14px] font-body text-center leading-relaxed mb-7" style={{ color: '#9090A8' }}>
            Order from the best local restaurants.<br />
            Fast delivery, fresh food, every time.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <button
            className="btn-yellow w-full py-4 text-[16px]"
            onClick={onStart}
          >
            Get Started 🚀
          </button>
          <button className="btn-ghost w-full py-[14px] text-[15px]">
            Sign In
          </button>
        </div>

        {/* Social proof */}
        <div className="flex items-center justify-center gap-3 mt-5 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
          <div className="flex -space-x-2">
            {[11, 12, 13].map(n => (
              <img key={n} src={`https://i.pravatar.cc/32?img=${n}`} alt=""
                className="w-7 h-7 rounded-full border-2 border-white object-cover" />
            ))}
          </div>
          <span className="text-[12px] font-body" style={{ color: '#9090A8' }}>
            <strong style={{ color: '#1A1A2E' }}>12,400+</strong> happy customers
          </span>
        </div>
      </div>
    </div>
  )
}
