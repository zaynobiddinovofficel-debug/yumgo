import { useState } from 'react'
import { IcoBack } from '../components/Icons.jsx'
import EmptyState from '../components/common/EmptyState.jsx'

const categories = [
  { id: 'food', label: 'Ovqat' },
  { id: 'service', label: 'Servis' },
  { id: 'clean', label: 'Tozalik' },
  { id: 'overall', label: 'Umumiy' },
]

export default function FeedbackScreen({ onBack }) {
  const [rating, setRating] = useState(0)
  const [cat, setCat] = useState('food')
  const [note, setNote] = useState('')
  const [voice, setVoice] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return <EmptyState emoji="💛" title="Rahmat!" subtitle="Fikringiz uchun minnatdormiz" onAction={onBack} actionLabel="Orqaga" />
  }

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="flex items-center gap-3 px-4 pt-5 pb-3">
        <button className="w-10 h-10 rounded-[13px] flex items-center justify-center" style={{ background: '#F3F3F8' }} onClick={onBack}>
          <IcoBack size={18} />
        </button>
        <h1 className="text-[20px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          Fikr-mulohaza
        </h1>
      </div>

      <div className="flex-1 scroll-y px-4 pb-5">
        <section className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Baholang
          </p>
          <div className="flex items-center gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setRating(n)}
                className="text-[26px] transition-transform"
                style={{ transform: rating === n ? 'scale(1.2)' : 'scale(1)' }}
              >
                {rating >= n ? '⭐' : '☆'}
              </button>
            ))}
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className="px-3 py-2 rounded-[12px] text-[12px] font-body font-semibold"
                style={
                  cat === c.id
                    ? { background: '#FFBE00', color: '#1A1A2E', boxShadow: '0 4px 14px rgba(255,190,0,0.35)' }
                    : { background: '#F3F3F8', color: '#555570' }
                }
              >
                {c.label}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Ovozli fikr
          </p>
          <div
            className="flex items-center justify-between px-4 py-3 rounded-[14px]"
            style={{ background: 'rgba(255,190,0,0.12)', border: '1px dashed #FFBE00' }}
          >
            <div>
              <p className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>
                {voice ? 'Yozilmoqda...' : 'Ovoz yozish'}
              </p>
              <p className="text-[11px] font-body" style={{ color: '#9090A8' }}>
                Tugmani bosing va gapiring
              </p>
            </div>
            <button
              className="w-12 h-12 rounded-full flex items-center justify-center text-[18px]"
              style={{ background: voice ? '#FF4757' : '#FFBE00', color: '#1A1A2E' }}
              onClick={() => setVoice((v) => !v)}
            >
              {voice ? '⏹' : '🎙️'}
            </button>
          </div>
        </section>

        <section className="bg-white rounded-[18px] p-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Matnli fikr
          </p>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Qanday takliflaringiz bor?"
            rows={4}
            className="w-full bg-[#F9F9FB] rounded-[12px] px-3 py-2 text-[13px] font-body outline-none"
            style={{ border: '1px solid #F0F0F5', color: '#1A1A2E' }}
          />
          <button className="btn-yellow w-full py-3 text-[14px] mt-3" onClick={() => setSubmitted(true)}>
            Yuborish
          </button>
        </section>
      </div>
    </div>
  )
}
