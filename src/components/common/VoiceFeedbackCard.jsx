import { Mic, Square, Play } from 'lucide-react'
import { useState } from 'react'

export default function VoiceFeedbackCard() {
  const [state, setState] = useState('idle')
  const toggle = () => setState((s) => (s === 'recording' ? 'recorded' : 'recording'))

  return (
    <div className="rounded-2xl border border-yellow-50 bg-white shadow-sm p-4 space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">Ovozli fikr</p>
          <p className="text-xs text-slate-500">Boshlang va biz eshitamiz</p>
        </div>
        <span className="text-[11px] font-semibold text-amber-600 bg-amber-100 px-2 py-1 rounded-full">
          {state === 'recording' ? 'Yozilmoqda...' : state === 'recorded' ? 'Saqlangan' : 'Tayyor'}
        </span>
      </div>
      <div className="flex items-center gap-3">
        <button
          onClick={toggle}
          className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white ${
            state === 'recording' ? 'bg-rose-500 shadow-lg' : 'bg-amber-400 shadow soft-shadow'
          }`}
        >
          {state === 'recording' ? <Square size={20} /> : <Mic size={20} />}
        </button>
        <button className="h-12 w-12 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center">
          <Play size={18} />
        </button>
        <div className="flex-1 h-3 rounded-full bg-slate-100 overflow-hidden">
          <div className={`h-full ${state !== 'idle' ? 'w-3/4 bg-amber-300' : 'w-1/4 bg-amber-100'}`} />
        </div>
      </div>
    </div>
  )
}
