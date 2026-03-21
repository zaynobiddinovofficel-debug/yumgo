import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopHeader from '../components/layout/TopHeader.jsx'
import CartSummary from '../components/cart/CartSummary.jsx'
import { useCartStore } from '../store/useCartStore.js'
import { useOrderStore } from '../store/useOrderStore.js'
import { formatCurrency } from '../utils/format.js'

const methods = [
  { id: 'table', label: 'Stolga olib kelish' },
  { id: 'pickup', label: 'Olib ketish' },
  { id: 'delivery', label: 'Yetkazib berish' },
]

const payments = [
  { id: 'cash', label: 'Naqd' },
  { id: 'card', label: 'Karta' },
  { id: 'later', label: 'Keyinroq to‘lash' },
]

export default function Checkout() {
  const { detailed, total, clear } = useCartStore()
  const { createFromCart } = useOrderStore()
  const navigate = useNavigate()
  const [method, setMethod] = useState('table')
  const [payment, setPayment] = useState('card')
  const [note, setNote] = useState('')
  const list = detailed()
  const subtotal = total()

  const handleConfirm = () => {
    const id = 'YG-' + Math.floor(4000 + Math.random() * 999).toString()
    createFromCart({ id, total: subtotal, items: list })
    clear()
    navigate('/success', { state: { id, total: subtotal } })
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <TopHeader title="To‘lov" subtitle="Buyurtmani tasdiqlash" showBack showLocation={false} />
      <div className="px-5 space-y-4">
        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-2">
          <h4 className="text-sm font-bold text-slate-900">Taomlar</h4>
          {list.map((item) => (
            <div key={item.id} className="flex items-center justify-between text-sm text-slate-700">
              <span>{item.name} × {item.qty}</span>
              <span className="font-semibold">{formatCurrency(item.price * item.qty)}</span>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-slate-900">Ovqatlanish turi</h4>
          <div className="grid grid-cols-3 gap-2">
            {methods.map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`rounded-2xl px-3 py-3 text-sm font-semibold border ${
                  method === m.id ? 'bg-amber-50 border-amber-300 text-amber-800' : 'bg-slate-50 border-slate-100 text-slate-700'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-yellow-50 shadow-sm space-y-3">
          <h4 className="text-sm font-bold text-slate-900">To‘lov usuli</h4>
          <div className="flex gap-2">
            {payments.map((p) => (
              <button
                key={p.id}
                onClick={() => setPayment(p.id)}
                className={`flex-1 rounded-2xl px-3 py-3 text-sm font-semibold border ${
                  payment === p.id ? 'bg-black text-white border-black' : 'bg-slate-50 border-slate-100 text-slate-700'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <h4 className="text-sm font-bold text-slate-900">Izoh</h4>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Masalan: 12-stol, sousni alohida"
            rows={3}
            className="w-full rounded-2xl border border-yellow-50 bg-white p-3 text-sm outline-none shadow-inner"
          />
        </div>

        <CartSummary subtotal={subtotal} />

        <button
          onClick={handleConfirm}
          className="w-full bg-amber-400 text-black py-3 rounded-2xl font-extrabold shadow-[0_16px_40px_rgba(255,193,7,0.35)]"
        >
          Buyurtmani tasdiqlash
        </button>
      </div>
    </div>
  )
}
