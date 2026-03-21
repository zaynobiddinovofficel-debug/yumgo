import { useEffect, useState } from 'react'

export default function Toast({ message, emoji = '✅', onDone }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Slight delay so the enter animation is visible
    const t1 = setTimeout(() => setVisible(true), 30)
    const t2 = setTimeout(() => { setVisible(false); setTimeout(onDone, 320) }, 2200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div
      className="absolute top-16 left-4 right-4 z-[100] flex items-center gap-3 px-4 py-3 rounded-[16px]"
      style={{
        background: '#1A1A2E',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        transition: 'opacity 0.28s ease, transform 0.28s cubic-bezier(0.34,1.56,0.64,1)',
        opacity:   visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(-12px)',
      }}
    >
      <span className="text-[20px]">{emoji}</span>
      <span className="flex-1 text-[13px] font-body font-semibold text-white">{message}</span>
    </div>
  )
}
