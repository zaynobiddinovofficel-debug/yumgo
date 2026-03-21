import TopHeader from '../components/layout/TopHeader.jsx'
import { useCartStore } from '../store/useCartStore.js'
import { products } from '../data/products.js'
import QuantityStepper from '../components/common/QuantityStepper.jsx'
import CartSummary from '../components/cart/CartSummary.jsx'
import EmptyState from '../components/common/EmptyState.jsx'
import { formatCurrency } from '../utils/format.js'
import { Trash2, PlusCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function Cart() {
  const { items, detailed, updateQty, remove, total, setNote, clear } = useCartStore()
  const navigate = useNavigate()
  const list = detailed()

  return (
    <div className="flex-1 overflow-y-auto pb-28">
      <TopHeader title="Savat" subtitle="Buyurtmani yakunlang" showBack showLocation={false} />
      <div className="px-5 space-y-4">
        {list.length === 0 ? (
          <EmptyState title="Savat bo‘sh" subtitle="Taom tanlab, qo‘shing" icon="🛍️" action="Menyuga qaytish" onAction={() => navigate('/home')} />
        ) : (
          <>
            <div className="space-y-3">
              {list.map((item) => (
                <div key={item.id} className="p-3 rounded-2xl bg-white border border-yellow-50 shadow-sm flex gap-3">
                  <img src={item.image} alt={item.name} className="h-16 w-16 rounded-2xl object-cover" />
                  <div className="flex-1 space-y-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-bold text-slate-900">{item.name}</p>
                        <p className="text-[11px] text-slate-500">{item.prepTime}</p>
                      </div>
                      <button onClick={() => remove(item.id)} className="text-rose-500">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900">{formatCurrency(item.price * item.qty)}</span>
                      <QuantityStepper value={item.qty} onChange={(v) => updateQty(item.id, v)} />
                    </div>
                    <input
                      value={item.note || ''}
                      onChange={(e) => setNote(item.id, e.target.value)}
                      placeholder="Izoh (sousni alohida...)"
                      className="w-full text-xs bg-slate-50 rounded-xl px-3 py-2 outline-none text-slate-600"
                    />
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate('/categories')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-100 text-slate-700 font-semibold"
            >
              <PlusCircle size={18} /> Yana qo‘shish
            </button>

            <CartSummary subtotal={total()} />

            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-black text-white py-3 rounded-2xl font-semibold shadow-[0_16px_40px_rgba(0,0,0,0.25)]"
            >
              To‘lovga o‘tish
            </button>

            <button onClick={clear} className="w-full text-sm text-slate-500 underline">
              Savatni tozalash
            </button>
          </>
        )}
      </div>
    </div>
  )
}
