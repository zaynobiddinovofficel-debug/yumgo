export default function CategoryChip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
        active ? 'bg-amber-400 text-black border-amber-300 shadow-md shadow-amber-200' : 'bg-white border-slate-100 text-slate-600'
      }`}
    >
      {label}
    </button>
  )
}
