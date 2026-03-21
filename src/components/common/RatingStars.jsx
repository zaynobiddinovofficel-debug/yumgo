import { Star } from 'lucide-react'

export default function RatingStars({ value = 0, size = 16 }) {
  const full = Math.round(value)
  return (
    <div className="flex items-center gap-1 text-amber-500">
      {Array.from({ length: 5 }).map((_, idx) => (
        <Star key={idx} size={size} fill={idx < full ? '#fbbf24' : 'none'} strokeWidth={1.6} />
      ))}
      <span className="text-xs text-slate-500 ml-1">{value.toFixed(1)}</span>
    </div>
  )
}
