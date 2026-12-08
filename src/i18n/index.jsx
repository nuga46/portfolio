import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import id from './id'
import en from './en'
import ja from './ja'

// Daftar bahasa. Untuk menambah bahasa baru (misalnya Korea):
// 1. Salin en.js menjadi ko.js lalu terjemahkan isinya.
// 2. Import di sini dan tambahkan ke objek di bawah: { id, en, ja, ko }.
export const languages = { id, en, ja }

const STORAGE_KEY = 'lang'
const FALLBACK = 'en'

function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && languages[saved]) return saved
  } catch {
    // localStorage bisa diblokir browser, lanjut ke deteksi bahasa browser.
  }

  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const code = tag?.toLowerCase().split('-')[0]
    if (code && languages[code]) return code
  }
  return FALLBACK
}

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage)
  const t = languages[lang]

  const setLang = (next) => {
    if (!languages[next]) return
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Abaikan kalau tidak bisa disimpan.
    }
  }

  useEffect(() => {
    document.documentElement.lang = t.htmlLang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [t])

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage harus dipakai di dalam <LanguageProvider>')
  return ctx
}
