import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { LANGS, type Lang, makeT } from './translations'

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: ReturnType<typeof makeT>
}

const LangCtx = createContext<Ctx | null>(null)

const STORAGE_KEY = 'ae.lang'

function detect(): Lang {
  if (typeof window === 'undefined') return 'en'
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null
    if (saved && LANGS.some((l) => l.code === saved)) return saved
  } catch { /* ignore */ }
  const nav = (navigator.language || 'en').toLowerCase()
  if (nav.startsWith('zh')) return 'zh'
  if (nav.startsWith('ko')) return 'ko'
  if (nav.startsWith('ja')) return 'ja'
  if (nav.startsWith('tr')) return 'tr'
  if (nav.startsWith('vi')) return 'vi'
  return 'en'
}

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  // Hydrate from storage / browser only on client to avoid SSR mismatch
  useEffect(() => { setLangState(detect()) }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(STORAGE_KEY, l) } catch { /* ignore */ }
    if (typeof document !== 'undefined') document.documentElement.lang = l
  }

  useEffect(() => {
    if (typeof document !== 'undefined') document.documentElement.lang = lang
  }, [lang])

  const value = useMemo<Ctx>(() => ({ lang, setLang, t: makeT(lang) }), [lang])

  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>
}

export function useLang() {
  const ctx = useContext(LangCtx)
  if (!ctx) throw new Error('useLang must be inside LangProvider')
  return ctx
}
