import { Heart } from 'lucide-react'
import { useFavoritesStore } from '../../store/useFavoritesStore.js'

export default function FavoriteButton({ id, size = 18 }) {
  const { toggle, isFav } = useFavoritesStore()
  const active = isFav(id)
  return (
    <button
      onClick={() => toggle(id)}
      className={`h-9 w-9 rounded-full flex items-center justify-center transition-all ${
        active ? 'bg-rose-100 text-rose-500' : 'bg-white/90 text-slate-700'
      } shadow-sm`}
    >
      <Heart size={size} fill={active ? '#f43f5e' : 'none'} />
    </button>
  )
}
