import { Bell, MapPin, ChevronLeft, Languages } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import LanguageSwitcher from '../common/LanguageSwitcher.jsx'

export default function TopHeader({ title, subtitle, showBack = false, onBack, showLocation = true, rightSlot, compact }) {
  const navigate = useNavigate()

  return (
    <header className="px-5 pt-5 pb-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            onClick={onBack || (() => navigate(-1))}
            className="h-10 w-10 rounded-2xl bg-white border border-yellow-50 shadow-sm flex items-center justify-center text-slate-700"
          >
            <ChevronLeft size={20} />
          </button>
        )}
        <div>
          <p className="text-xs text-slate-500">{subtitle || (showLocation ? 'Yangi ta’mga xush kelibsiz' : '')}</p>
          <h2 className="text-xl font-extrabold text-slate-900">{title}</h2>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {rightSlot}
        {showLocation && (
          <div className="hidden sm:flex items-center gap-1 px-3 py-1.5 rounded-full bg-yellow-50 text-amber-700 text-xs font-semibold">
            <MapPin size={14} /> 12-stol
          </div>
        )}
        <button className="h-10 w-10 rounded-2xl bg-white border border-yellow-50 shadow-sm flex items-center justify-center text-slate-700">
          <Bell size={18} />
        </button>
        {!compact && (
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
        )}
      </div>
    </header>
  )
}
