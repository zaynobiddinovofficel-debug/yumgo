import { create } from 'zustand'
import { pastOrders as seededPast, activeOrder as seededActive } from '../data/orders.js'

export const useOrderStore = create((set, get) => ({
  active: seededActive,
  history: seededPast,
  setActive: (order) => set({ active: order }),
  advanceStep: () =>
    set((state) => {
      const steps = state.active?.steps || []
      const nextIndex = steps.findIndex((s) => !s.done)
      if (nextIndex === -1) return state
      const newSteps = steps.map((s, idx) => (idx === nextIndex ? { ...s, done: true } : s))
      return { active: { ...state.active, steps: newSteps } }
    }),
  addHistory: (order) => set((state) => ({ history: [{ ...order }, ...state.history] })),
  clearActive: () => set({ active: null }),
  createFromCart: ({ id, total, items }) => {
    const order = {
      id,
      total,
      eta: '15-20 daqiqa',
      steps: [
        { label: 'Qabul qilindi', done: true },
        { label: 'Tayyorlanmoqda', done: false },
        { label: 'Tayyor', done: false },
        { label: 'Yetkazilmoqda', done: false },
      ],
      items,
    }
    set({ active: order })
    get().addHistory({ id, total, date: new Date().toISOString().slice(0, 10), items: items.map((i) => i.name), status: 'Jarayonda' })
  },
}))
