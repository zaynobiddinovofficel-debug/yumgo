import uz from './locales/uz.js'
import ru from './locales/ru.js'
import en from './locales/en.js'
import { useLanguageStore } from '../store/useLanguageStore.js'
import { useMemo } from 'react'

const dictionaries = { uz, ru, en }

export function useI18n() {
  const { lang } = useLanguageStore()
  const dict = useMemo(() => dictionaries[lang] || uz, [lang])

  const t = (key, fallback) => dict[key] || fallback || key

  return { t, lang }
}
