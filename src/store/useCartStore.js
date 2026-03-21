import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { products } from '../data/products.js'

const findProduct = (id) => products.find((p) => p.id === id)

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      add: (id, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i.id === id)
          if (existing) {
            return { items: state.items.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i)) }
          }
          return { items: [...state.items, { id, qty, note: '' }] }
        }),
      remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
      updateQty: (id, qty) =>
        set((state) => ({
          items: state.items
            .map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
            .filter((i) => i.qty > 0),
        })),
      setNote: (id, note) => set((state) => ({ items: state.items.map((i) => (i.id === id ? { ...i, note } : i)) })),
      clear: () => set({ items: [] }),
      total: () =>
        get()
          .items.map((item) => {
            const product = findProduct(item.id)
            return product ? product.price * item.qty : 0
          })
          .reduce((a, b) => a + b, 0),
      totalCount: () => get().items.reduce((s, i) => s + i.qty, 0),
      detailed: () =>
        get().items
          .map((i) => {
            const product = findProduct(i.id)
            return product ? { ...product, ...i } : null
          })
          .filter(Boolean),
    }),
    { name: 'yumgo-cart' },
  ),
)
