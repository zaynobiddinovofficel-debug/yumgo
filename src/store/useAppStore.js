import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PRODUCTS } from '../data/data.js'

const deliveryFee = 2.99

export const useAppStore = create(
  persist(
    (set, get) => ({
      cart: [],
      favorites: [],
      activeOrder: null,
      orders: [],
      notifications: [
        { id: 'n1', type: 'promo', title: '30% chegirma', body: 'Bugun barcha burgerlarga 30% chegirma!', time: 'Bugun' },
        { id: 'n2', type: 'order', title: 'Buyurtma tayyorlanmoqda', body: 'Buyurtmangiz oshxonada tayyorlanmoqda.', time: '15 daqiqa oldin' },
      ],
      setFavorites: (ids) => set({ favorites: ids }),
      toggleFavorite: (id) => {
        const favs = new Set(get().favorites)
        favs.has(id) ? favs.delete(id) : favs.add(id)
        set({ favorites: Array.from(favs) })
      },
      addToCart: (product, qty = 1, note = '', extras = []) => {
        set((state) => {
          const existing = state.cart.find((i) => i.id === product.id)
          const updated = existing
            ? state.cart.map((i) =>
                i.id === product.id ? { ...i, qty: i.qty + qty, note: note || i.note, extras: extras.length ? extras : i.extras } : i
              )
            : [...state.cart, { id: product.id, qty, note, extras }]
          return { cart: updated }
        })
      },
      updateQty: (id, qty) =>
        set((state) => ({ cart: qty <= 0 ? state.cart.filter((i) => i.id !== id) : state.cart.map((i) => (i.id === id ? { ...i, qty } : i)) })),
      setNote: (id, note) => set((state) => ({ cart: state.cart.map((i) => (i.id === id ? { ...i, note } : i)) })),
      clearCart: () => set({ cart: [] }),
      placeOrder: () => {
        const items = get().cart
        if (!items.length) return null
        const productsMap = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]))
        const total = items.reduce((s, i) => s + (productsMap[i.id]?.price || 0) * i.qty, 0) + deliveryFee
        const order = {
          id: `YG-${Math.floor(1000 + Math.random() * 9000)}`,
          status: 'preparing',
          eta: '18-25 min',
          createdAt: new Date().toISOString(),
          items,
          total,
        }
        set((state) => ({
          activeOrder: order,
          orders: [order, ...state.orders],
          cart: [],
          notifications: [
            { id: `n-${Date.now()}`, type: 'order', title: 'Buyurtma qabul qilindi', body: `#${order.id} tayyorlanmoqda`, time: 'hozir' },
            ...state.notifications,
          ],
        }))
        return order
      },
      markOrderStep: (status) => set((state) => ({ activeOrder: state.activeOrder ? { ...state.activeOrder, status } : null })),
      completeActive: () =>
        set((state) => ({
          activeOrder: state.activeOrder ? { ...state.activeOrder, status: 'delivered' } : null,
        })),
    }),
    { name: 'yumgo-app' }
  )
)
