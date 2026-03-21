import { useParams, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../data/products.js'
import TopHeader from '../components/layout/TopHeader.jsx'
import FavoriteButton from '../components/common/FavoriteButton.jsx'
import RatingStars from '../components/common/RatingStars.jsx'
import PriceTag from '../components/common/PriceTag.jsx'
import QuantityStepper from '../components/common/QuantityStepper.jsx'
import { useCartStore } from '../store/useCartStore.js'

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === id)
  const [qty, setQty] = useState(1)
  const [note, setNote] = useState('')
  const { add, setNote: setCartNote } = useCartStore()

  if (!product) return <div className="p-6">Topilmadi</div>

  const handleAdd = () => {
    add(product.id, qty)
    setCartNote(product.id, note)
    navigate('/cart')
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title={product.name} subtitle={product.category} showBack onBack={() => navigate(-1)} showLocation={false} />
      <div className="px-5 space-y-5">
        <div className="relative rounded-3xl overflow-hidden bg-white border border-yellow-50 shadow-[0_20px_60px_rgba(0,0,0,0.12)]">
          <img src={product.image} alt={product.name} className="h-72 w-full object-cover" />
          <div className="absolute top-4 right-4">
            <FavoriteButton id={product.id} size={20} />
          </div>
          <div className="absolute bottom-4 left-4 bg-white/90 rounded-2xl px-4 py-2 shadow-md">
            <RatingStars value={product.rating} />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">{product.name}</h2>
            <p className="text-sm text-slate-500">{product.calories} kcal · {product.prepTime}</p>
          </div>
          <PriceTag value={product.price} old={product.oldPrice} />
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold">Halol</span>
          {product.isPopular && <span className="px-3 py-1 rounded-full bg-black text-white text-xs font-semibold">Bestseller</span>}
          {product.isNew && <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">Yangi</span>}
        </div>

        <div className="space-y-2">
          <h4 className="text-lg font-bold text-slate-900">Tavsif</h4>
          <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
        </div>

        <div className="space-y-2">
          <h4 className="text-lg font-bold text-slate-900">Ingredientlar</h4>
          <div className="flex flex-wrap gap-2">
            {product.ingredients.map((ing) => (
              <span key={ing} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold text-slate-700">
                {ing}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-lg font-bold text-slate-900">Izoh</h4>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Mayo qo‘shmang..."
            className="w-full rounded-2xl border border-yellow-50 bg-white p-3 text-sm outline-none shadow-inner"
            rows={3}
          />
        </div>

        <div className="flex items-center justify-between bg-white border border-yellow-50 rounded-2xl p-3 shadow-sm">
          <QuantityStepper value={qty} onChange={setQty} />
          <button
            onClick={handleAdd}
            className="flex-1 ml-3 bg-black text-white py-3 rounded-2xl font-semibold shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
          >
            Savatga qo‘shish
          </button>
        </div>
      </div>
    </div>
  )
}
