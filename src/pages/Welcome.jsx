import { ArrowRight, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useI18n } from '../i18n/index.js'

export default function Welcome() {
  const navigate = useNavigate()
  const { t } = useI18n()
  return (
    <div className="relative h-full flex flex-col">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-300 via-amber-200 to-white" />
      <div className="relative flex-1">
        <div className="h-2/3 bg-amber-300 rounded-b-[36px] overflow-hidden p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-white/70 text-amber-700 text-xs font-semibold inline-flex items-center gap-1">
              <Sparkles size={14} /> Premium ta’mlar
            </span>
            <button onClick={() => navigate('/home')} className="text-sm font-semibold text-black/70 underline">
              {t('skip', 'Ko‘rish')}
            </button>
          </div>
          <div className="flex items-end justify-center">
            <div className="w-64 h-64 rounded-full bg-white/60 blur-3xl absolute" />
            <img
              src="https://images.unsplash.com/photo-1606756790138-261f08e9c4cc?auto=format&fit=crop&w=800&q=80"
              alt="hero food"
              className="relative h-64 w-64 object-cover rounded-full shadow-2xl border-4 border-white"
            />
          </div>
        </div>
        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-extrabold text-slate-900 leading-tight">{t('welcome_title', 'Yangi ta’mlar, bir bosishda')}</h1>
          <p className="text-slate-600 text-sm">{t('welcome_sub', 'Issiq, mazali va rang-barang menyu. Bugunoq buyurtma bering.')}</p>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => navigate('/home')}
              className="flex-1 bg-black text-white py-3 rounded-2xl font-semibold text-sm shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
            >
              {t('start_now', 'Boshlash')}
            </button>
            <button
              onClick={() => navigate('/offers')}
              className="flex items-center justify-center gap-2 px-4 bg-white border border-yellow-100 text-slate-800 rounded-2xl font-semibold shadow-sm"
            >
              {t('offers', 'Aksiyalar')} <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
