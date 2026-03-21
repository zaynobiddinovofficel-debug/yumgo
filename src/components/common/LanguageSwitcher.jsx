import { useLanguageStore } from '../../store/useLanguageStore.js'
import { Languages } from 'lucide-react'

const options = [
  { id: 'uz', label: 'O‘zb' },
  { id: 'ru', label: 'Рус' },
  { id: 'en', label: 'Eng' },
]

export default function LanguageSwitcher({ compact = false }) {
  const { lang, setLang } = useLanguageStore()

  if (compact) {
    return (
      <button
        onClick={() => setLang(lang === 'uz' ? 'ru' : lang === 'ru' ? 'en' : 'uz')}
        className="h-10 w-10 rounded-2xl bg-white border border-yellow-50 shadow-sm flex items-center justify-center text-slate-700"
      >
        <Languages size={18} />
      </button>
    )
  }

  return (
    <div className="bg-white border border-yellow-100 rounded-2xl px-2 py-1 shadow-sm flex items-center gap-1">
      <Languages size={16} className="text-amber-600" />
      {options.map((o) => (
        <button
          key={o.id}
          onClick={() => setLang(o.id)}
          className={`px-2 py-1 text-xs font-semibold rounded-xl transition-all ${o.id === lang ? 'bg-amber-100 text-amber-700' : 'text-slate-600'}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
