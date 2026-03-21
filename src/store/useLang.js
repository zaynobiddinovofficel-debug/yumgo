import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { translate } from '../i18n/strings.js'

export const useLang = create(
  persist(
    (set, get) => ({
      lang: 'uz',
      setLang: (lang) => set({ lang }),
      t: (key, fallback) => translate(get().lang, key, fallback),
    }),
    { name: 'yumgo-lang' }
  )
)
