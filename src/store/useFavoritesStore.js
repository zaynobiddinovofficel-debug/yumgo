import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavoritesStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      toggle: (id) =>
        set((state) => {
          const exists = state.favorites.includes(id)
          return { favorites: exists ? state.favorites.filter((f) => f !== id) : [...state.favorites, id] }
        }),
      isFav: (id) => get().favorites.includes(id),
      clear: () => set({ favorites: [] }),
    }),
    { name: 'yumgo-fav' },
  ),
)
