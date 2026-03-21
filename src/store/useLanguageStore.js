import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useLanguageStore = create(
  persist(
    (set, get) => ({
      lang: 'uz',
      setLang: (lang) => set({ lang }),
      boot: () => {
        const current = get().lang
        if (!current) set({ lang: 'uz' })
      },
    }),
    { name: 'yumgo-lang' },
  ),
)
