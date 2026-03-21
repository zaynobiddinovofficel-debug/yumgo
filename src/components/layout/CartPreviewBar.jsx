import { ShoppingBag } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../../utils/format.js'

export default function CartPreviewBar({ count, total }) {
  const navigate = useNavigate()
  if (!count) return null
  return (
    <div className="fixed bottom-20 left-0 right-0 flex justify-center z-20">
      <div className="flex items-center gap-3 bg-black text-white px-4 py-3 rounded-2xl shadow-2xl w-[92%] max-w-md">
        <div className="h-11 w-11 rounded-xl bg-white/10 flex items-center justify-center">
          <ShoppingBag size={22} />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">{count} ta</p>
          <p className="text-xs text-gray-200">{formatCurrency(total)}</p>
        </div>
        <button
          onClick={() => navigate('/cart')}
          className="px-4 py-2 rounded-xl bg-amber-400 text-black font-semibold shadow-[0_10px_30px_rgba(255,193,7,0.4)]"
        >
          Savat
        </button>
      </div>
    </div>
  )
}
