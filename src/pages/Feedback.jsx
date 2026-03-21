import { useState } from 'react'
import TopHeader from '../components/layout/TopHeader.jsx'
import VoiceFeedbackCard from '../components/common/VoiceFeedbackCard.jsx'
import RatingStars from '../components/common/RatingStars.jsx'

const aspects = ['Ovqat', 'Servis', 'Tozalik', 'Umumiy']

export default function Feedback() {
  const [score, setScore] = useState(4)
  const [aspect, setAspect] = useState(aspects[0])
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="Fikr bildirish" subtitle="Sizning fikringiz muhim" showBack showLocation={false} />
      <div className="px-5 space-y-4">
        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-3">
          <p className="text-sm font-semibold text-slate-900">Baholang</p>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                onClick={() => setScore(n)}
                className={`h-11 w-11 rounded-2xl flex items-center justify-center text-lg font-bold ${
                  score >= n ? 'bg-amber-400 text-black' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {n}
              </button>
            ))}
          </div>
          <RatingStars value={score} />
        </div>

        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-2">
          <p className="text-sm font-semibold text-slate-900">Yo‘nalish</p>
          <div className="flex flex-wrap gap-2">
            {aspects.map((a) => (
              <button
                key={a}
                onClick={() => setAspect(a)}
                className={`px-3 py-2 rounded-full text-sm font-semibold ${
                  aspect === a ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        <VoiceFeedbackCard />

        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-900">Matnli fikr</p>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Bugungi buyurtma haqida qisqa yozing..."
            rows={4}
            className="w-full rounded-2xl border border-yellow-50 bg-white p-3 text-sm outline-none shadow-inner"
          />
        </div>

        <button
          onClick={() => setSent(true)}
          className="w-full bg-black text-white py-3 rounded-2xl font-semibold shadow-lg"
        >
          Yuborish
        </button>

        {sent && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-semibold">
            Rahmat! Fikringiz qabul qilindi.
          </div>
        )}
      </div>
    </div>
  )
}
