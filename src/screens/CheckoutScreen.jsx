import { useMemo, useState } from 'react'
import { PRODUCTS } from '../data/data.js'
import { useAppStore } from '../store/useAppStore.js'
import EmptyState from '../components/common/EmptyState.jsx'
import { IcoBack } from '../components/Icons.jsx'

export default function CheckoutScreen({ onBack, onSuccess }) {
  const { cart, updateQty, setNote, placeOrder } = useAppStore()
  const [method, setMethod] = useState('table')
  const [payment, setPayment] = useState('cash')
  const [table, setTable] = useState('A12')
  const [note, setNoteLocal] = useState('')

  const map = useMemo(() => Object.fromEntries(PRODUCTS.map((p) => [p.id, p])), [])
  const subtotal = cart.reduce((s, i) => s + (map[i.id]?.price || 0) * i.qty, 0)
  const delivery = method === 'delivery' ? 2.99 : 0
  const total = subtotal + delivery

  const handleConfirm = () => {
    const order = placeOrder()
    onSuccess && onSuccess(order)
  }

  if (!cart.length) {
    return <EmptyState emoji="🛒" title="Savat bo‘sh" subtitle="Bosh sahifaga qayting va taom tanlang" onAction={onBack} actionLabel="Orqaga" />
  }

  return (
    <div className="flex flex-col h-full bg-white screen-enter">
      <div className="flex items-center gap-3 px-4 pt-5 pb-3">
        <button className="w-10 h-10 rounded-[13px] flex items-center justify-center" style={{ background: '#F3F3F8' }} onClick={onBack}>
          <IcoBack size={18} />
        </button>
        <h1 className="text-[20px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
          Checkout
        </h1>
      </div>

      <div className="flex-1 scroll-y px-4 pb-5">
        <section className="bg-white rounded-[18px] p-4 mb-3" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Buyurtma
          </p>
          <div className="flex flex-col gap-3">
            {cart.map((item) => {
              const p = map[item.id]
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <img src={p.thumb} alt={p.name} className="w-[62px] h-[62px] rounded-[14px] object-cover" />
                  <div className="flex-1">
                    <p className="text-[13px] font-body font-semibold" style={{ color: '#1A1A2E' }}>
                      {p.name}
                    </p>
                    <p className="text-[12px] font-body" style={{ color: '#9090A8' }}>
                      {p.cal} kal · {p.prepTime}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <div className="flex items-center gap-2 px-2 py-1 rounded-[10px]" style={{ background: '#F3F3F8' }}>
                        <button className="text-[16px]" onClick={() => updateQty(item.id, item.qty - 1)}>
                          −
                        </button>
                        <span className="text-[13px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
                          {item.qty}
                        </span>
                        <button className="text-[16px]" onClick={() => updateQty(item.id, item.qty + 1)}>
                          +
                        </button>
                      </div>
                      <span className="text-[13px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
                        ${(p.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                    <input
                      value={item.note || ''}
                      onChange={(e) => setNote(item.id, e.target.value)}
                      placeholder="Izoh (masalan: soussiz)"
                      className="mt-2 w-full bg-[#F9F9FB] rounded-[10px] px-3 py-2 text-[12px] font-body outline-none"
                      style={{ border: '1px solid #F0F0F5', color: '#1A1A2E' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="bg-white rounded-[18px] p-4 mb-3" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Yetkazish usuli
          </p>
          <div className="flex gap-2">
            {[
              { id: 'table', label: 'Stolga olib kelish' },
              { id: 'pickup', label: 'Olib ketish' },
              { id: 'delivery', label: 'Yetkazib berish' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className="flex-1 px-3 py-2.5 rounded-[12px] text-[12px] font-body font-semibold"
                style={
                  method === m.id
                    ? { background: '#FFBE00', color: '#1A1A2E', boxShadow: '0 4px 14px rgba(255,190,0,0.35)' }
                    : { background: '#F3F3F8', color: '#555570' }
                }
              >
                {m.label}
              </button>
            ))}
          </div>
          {method === 'table' && (
            <div className="mt-3">
              <label className="text-[12px] font-body mb-1 block" style={{ color: '#9090A8' }}>
                Stol raqami
              </label>
              <input
                value={table}
                onChange={(e) => setTable(e.target.value)}
                className="w-full bg-[#F9F9FB] rounded-[10px] px-3 py-2 text-[13px] font-body outline-none"
                style={{ border: '1px solid #F0F0F5', color: '#1A1A2E' }}
              />
            </div>
          )}
        </section>

        <section className="bg-white rounded-[18px] p-4 mb-3" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            To‘lov
          </p>
          <div className="flex gap-2">
            {[
              { id: 'cash', label: 'Naqd' },
              { id: 'card', label: 'Karta' },
              { id: 'later', label: 'Keyinroq' },
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setPayment(m.id)}
                className="flex-1 px-3 py-2.5 rounded-[12px] text-[12px] font-body font-semibold"
                style={
                  payment === m.id
                    ? { background: '#FFBE00', color: '#1A1A2E', boxShadow: '0 4px 14px rgba(255,190,0,0.35)' }
                    : { background: '#F3F3F8', color: '#555570' }
                }
              >
                {m.label}
              </button>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-[18px] p-4 mb-4" style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.06)' }}>
          <p className="text-[13px] font-body font-semibold mb-2" style={{ color: '#1A1A2E' }}>
            Izoh
          </p>
          <textarea
            value={note}
            onChange={(e) => setNoteLocal(e.target.value)}
            placeholder="Masalan: achchiq bo‘lmasin"
            rows={3}
            className="w-full bg-[#F9F9FB] rounded-[12px] px-3 py-2 text-[13px] font-body outline-none"
            style={{ border: '1px solid #F0F0F5', color: '#1A1A2E' }}
          />
        </section>
      </div>

      <div className="shrink-0 px-4 pb-5 pt-3 bg-white" style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.06)' }}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-body" style={{ color: '#9090A8' }}>
            Jami
          </span>
          <span className="text-[20px] font-display font-extrabold" style={{ color: '#1A1A2E' }}>
            ${total.toFixed(2)}
          </span>
        </div>
        <button className="btn-yellow w-full py-4 text-[15px]" onClick={handleConfirm}>
          Buyurtmani tasdiqlash
        </button>
      </div>
    </div>
  )
}
