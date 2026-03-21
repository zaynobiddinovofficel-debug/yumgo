import { Search, SlidersHorizontal } from 'lucide-react'

export default function SearchBar({ value, onChange, placeholder, onFilter }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 flex-1 bg-white rounded-2xl px-3 py-2 shadow-sm border border-yellow-50">
        <Search size={18} className="text-amber-500" />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-slate-400"
        />
      </div>
      {onFilter && (
        <button onClick={onFilter} className="h-11 w-11 rounded-2xl bg-black text-white flex items-center justify-center shadow-md">
          <SlidersHorizontal size={18} />
        </button>
      )}
    </div>
  )
}
