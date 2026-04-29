import { createContext, useContext, useEffect, useState } from 'react'

export type AirdropSeed = {
  project_id?: string
  project_name?: string
  coin_symbol?: string
  logo_url?: string
  status?: string
  phase_label?: string
  reward_type?: string
  total_raise?: number
  xscore?: number
  followers_count?: number
  task_summary?: { open: number; total: number; types: string[] }
  potential_score?: number
  snapshot_probability?: number
  last_status_update?: number
  funding_tier?: string | null
}

export type View =
  | { kind: 'home' }
  | { kind: 'detail'; id: string; name: string; seed?: AirdropSeed }

type Ctx = {
  view: View
  goHome: () => void
  goDetail: (a: AirdropSeed) => void
}

const RouterCtx = createContext<Ctx | null>(null)

const HASH_PREFIX = '#/p/'

function parseHash(): View {
  if (typeof window === 'undefined') return { kind: 'home' }
  const h = window.location.hash || ''
  if (!h.startsWith(HASH_PREFIX)) return { kind: 'home' }
  const rest = h.slice(HASH_PREFIX.length)
  const [id, qs] = rest.split('?')
  if (!id) return { kind: 'home' }
  const params = new URLSearchParams(qs || '')
  const name = params.get('n') || ''
  return { kind: 'detail', id, name }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [view, setView] = useState<View>({ kind: 'home' })
  const [seedById, setSeedById] = useState<Record<string, AirdropSeed>>({})

  useEffect(() => {
    setView(parseHash())
    const onHash = () => {
      setView(parseHash())
      // Always scroll to top when route changes
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  // Re-attach seed (in-memory, fast paint) when view is detail
  const enrichedView: View = view.kind === 'detail'
    ? { ...view, seed: seedById[view.id] ?? view.seed }
    : view

  const goHome = () => {
    if (typeof window !== 'undefined') {
      // Clear hash, leave the URL clean
      history.replaceState(null, '', window.location.pathname + window.location.search)
      setView({ kind: 'home' })
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }
  const goDetail = (a: AirdropSeed) => {
    if (!a.project_id) return
    setSeedById((m) => ({ ...m, [a.project_id!]: a }))
    const params = new URLSearchParams()
    if (a.project_name) params.set('n', a.project_name)
    const next = `${HASH_PREFIX}${a.project_id}?${params.toString()}`
    if (typeof window !== 'undefined') {
      window.location.hash = next
      // Hashchange handler will set view + scroll
    }
  }

  return (
    <RouterCtx.Provider value={{ view: enrichedView, goHome, goDetail }}>
      {children}
    </RouterCtx.Provider>
  )
}

export function useRouter() {
  const ctx = useContext(RouterCtx)
  if (!ctx) throw new Error('useRouter must be inside RouterProvider')
  return ctx
}
