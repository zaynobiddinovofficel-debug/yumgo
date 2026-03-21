import { Minus, Plus } from 'lucide-react'

export default function QuantityStepper({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 bg-slate-100 rounded-full px-2 py-1">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        className="h-8 w-8 rounded-full bg-white shadow-sm flex items-center justify-center text-slate-700"
      >
        <Minus size={16} />
      </button>
      <span className="w-8 text-center font-semibold text-slate-900">{value}</span>
      <button
        onClick={() => onChange(value + 1)}
        className="h-8 w-8 rounded-full bg-amber-400 text-black shadow-md flex items-center justify-center"
      >
        <Plus size={16} />
      </button>
    </div>
  )
}
