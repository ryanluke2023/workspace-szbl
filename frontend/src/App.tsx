import { useMemo, useState, useEffect, useRef } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
// ─────────────────────────────────────────────────────────────────
// Inline SVG logo (avoids missing asset in production build)
// ─────────────────────────────────────────────────────────────────
const BrandLogo = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 40 40"
    className={className}
  >
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="100%" stopColor="#6366f1" />
      </linearGradient>
    </defs>
    {/* Hexagon */}
    <polygon
      points="20,2 36,11 36,29 20,38 4,29 4,11"
      fill="url(#logoGrad)"
      opacity="0.15"
    />
    <polygon
      points="20,8 30,14 30,26 20,32 10,26 10,14"
      fill="url(#logoGrad)"
    />
    {/* Network nodes inside */}
    <circle cx="20" cy="20" r="3" fill="white" opacity="0.9" />
    <circle cx="12" cy="16" r="1.5" fill="white" opacity="0.6" />
    <circle cx="28" cy="16" r="1.5" fill="white" opacity="0.6" />
    <circle cx="12" cy="24" r="1.5" fill="white" opacity="0.6" />
    <circle cx="28" cy="24" r="1.5" fill="white" opacity="0.6" />
    {/* Connection lines */}
    <line x1="20" y1="20" x2="12" y2="16" stroke="white" strokeWidth="0.8" opacity="0.4" />
    <line x1="20" y1="20" x2="28" y2="16" stroke="white" strokeWidth="0.8" opacity="0.4" />
    <line x1="20" y1="20" x2="12" y2="24" stroke="white" strokeWidth="0.8" opacity="0.4" />
    <line x1="20" y1="20" x2="28" y2="24" stroke="white" strokeWidth="0.8" opacity="0.4" />
  </svg>
)
import {
  Activity, ArrowUpRight, BarChart3, Bell, Bot, Briefcase,
  CheckCircle2, ChevronRight, Database, Eye, Flame, Gauge,
  Globe, Layers, LineChart, Lock, Newspaper, Radar,
  Rocket, Search, Send, Shield, Sparkles, Target, Terminal,
  TrendingUp, Users, Wallet, Zap, Check, Coins, Image as ImageIcon, Gift, Clock,
} from 'lucide-react'
import { api } from './lib/api'
import { LangProvider, useLang } from './i18n/LangProvider'
import { LANGS, type Lang } from './i18n/translations'
import { RouterProvider, useRouter } from './router/RouterProvider'
import Detail from './pages/Detail'

// ─────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────
type Task = {
  title: string; type: string; status: string; cost: number;
  time_minutes: number; close_date: number; open_date: number;
  is_exclusive: boolean; external_link?: string;
  blockchains?: string[];
}
type Airdrop = {
  project_id?: string; project_name: string; coin_symbol?: string;
  logo_url?: string; status: string; phase_label: string;
  reward_type?: string; reward_date: number; last_status_update: number;
  total_raise: number; funding_tier?: string | null;
  xscore: number; followers_count: number;
  task_summary?: { open: number; total: number; types: string[] };
  tasks?: Task[];
  potential_score: number;
  snapshot_probability: number;
}
type Stats = {
  active_count: number; claimable_count: number;
  tracked_total: number; tracked_funding: number;
  tier1_count: number; open_tasks: number;
}
type Mind = {
  rank: number; project_name?: string; project_slug?: string;
  sentiment?: string; sentiment_score?: number;
  tags?: string[]; avatar_url?: string; handle?: string; symbol?: string;
}
type News = {
  id: string; title: string; summary?: string; source: string;
  url: string; project_name?: string; published_at?: number;
}
type Fund = {
  id: string; name: string; tier?: number; image?: string;
  invested_projects_count?: number;
  top_projects?: Array<{ project_id?: string; project_name?: string; project_image?: string }>;
}

// ─────────────────────────────────────────────────────────────────
// Formatters
// ─────────────────────────────────────────────────────────────────
const fmtUSD = (n?: number) => {
  if (!n) return '—'
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`
  return `$${n}`
}
const fmtNum = (n?: number) => {
  if (!n) return '—'
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  return `${n}`
}

function useTimeAgo() {
  const { t } = useLang()
  return (sec?: number) => {
    if (!sec) return ''
    const diff = Date.now() / 1000 - sec
    if (diff < 60) return t('time.now')
    if (diff < 3600) return t('time.minAgo', { n: Math.floor(diff / 60) })
    if (diff < 86400) return t('time.hrAgo', { n: Math.floor(diff / 3600) })
    return t('time.dayAgo', { n: Math.floor(diff / 86400) })
  }
}

const phaseColor = (phase?: string) => {
  switch (phase) {
    case 'Live': return 'text-emerald-300 bg-emerald-400/10 border-emerald-400/30'
    case 'Claimable': return 'text-amber-300 bg-amber-400/10 border-amber-400/30'
    case 'Snapshot': return 'text-sky-300 bg-sky-400/10 border-sky-400/30'
    case 'Distributed': return 'text-zinc-400 bg-zinc-500/10 border-zinc-500/30'
    default: return 'text-zinc-300 bg-zinc-700/20 border-zinc-600/30'
  }
}

const tierColor = (tier?: string | null) => {
  switch (tier) {
    case 'Tier 1': return 'text-cyan-200 bg-cyan-500/10 border-cyan-400/30'
    case 'Tier 2': return 'text-blue-200 bg-blue-500/10 border-blue-400/30'
    case 'Tier 3': return 'text-indigo-200 bg-indigo-500/10 border-indigo-400/30'
    default: return 'text-zinc-300 bg-zinc-700/20 border-zinc-600/30'
  }
}

const scoreColor = (s: number) => {
  if (s >= 70) return 'text-emerald-300'
  if (s >= 50) return 'text-amber-300'
  if (s >= 30) return 'text-sky-300'
  return 'text-zinc-400'
}

function usePhaseLabel() {
  const { t } = useLang()
  return (phase?: string) => {
    if (!phase) return '—'
    const key = `phase.${phase}` as const
    return t(key as any) || phase
  }
}

// ─────────────────────────────────────────────────────────────────
// Atoms
// ─────────────────────────────────────────────────────────────────
function ScoreRing({ score }: { score: number }) {
  const r = 22
  const c = 2 * Math.PI * r
  const dash = (Math.max(0, Math.min(100, score)) / 100) * c
  const stroke = score >= 70 ? '#34d399' : score >= 50 ? '#fbbf24' : score >= 30 ? '#38bdf8' : '#71717a'
  return (
    <div className="relative w-14 h-14 shrink-0">
      <svg width="56" height="56" className="rotate-[-90deg]">
        <circle cx="28" cy="28" r={r} stroke="rgba(255,255,255,0.06)" strokeWidth="4" fill="none" />
        <circle
          cx="28" cy="28" r={r} stroke={stroke} strokeWidth="4" fill="none"
          strokeDasharray={`${dash} ${c}`} strokeLinecap="round"
        />
      </svg>
      <div className={`absolute inset-0 grid place-items-center text-xs font-semibold ${scoreColor(score)}`}>
        {score}
      </div>
    </div>
  )
}

function Logo({ src, name, size = 36 }: { src?: string; name?: string; size?: number }) {
  if (!src) {
    return (
      <div
        className="rounded-md bg-gradient-to-br from-zinc-700 to-zinc-900 grid place-items-center text-[10px] font-semibold text-zinc-300"
        style={{ width: size, height: size }}
      >
        {name?.slice(0, 2).toUpperCase() ?? '··'}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={name ?? ''}
      width={size}
      height={size}
      className="rounded-md object-cover ring-1 ring-white/5"
      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
    />
  )
}

function Section({
  id, eyebrow, title, sub, children, action,
}: { id?: string; eyebrow?: string; title: string; sub?: string; children: React.ReactNode; action?: React.ReactNode }) {
  return (
    <section id={id} className="relative px-6 md:px-10 lg:px-16 py-16 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            {eyebrow && (
              <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-cyan-300/80 mb-3">
                <span className="w-6 h-px bg-cyan-400/60" />{eyebrow}
              </div>
            )}
            <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight">{title}</h2>
            {sub && <p className="mt-3 text-zinc-400 max-w-2xl">{sub}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Language switcher
// ─────────────────────────────────────────────────────────────────
function LangSwitcher() {
  const { lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0]
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        className="inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white px-2.5 h-9 rounded-md border border-white/10 hover:border-white/20"
        aria-label="Change language"
      >
        <Globe className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">{current.native}</span>
        <span className="sm:hidden uppercase">{current.code}</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-44 rounded-lg border border-white/10 bg-black/90 backdrop-blur-xl shadow-2xl py-1 z-50">
          {LANGS.map((l) => (
            <button
              key={l.code}
              onMouseDown={(e) => { e.preventDefault(); setLang(l.code as Lang); setOpen(false) }}
              className={`w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-white/5 ${lang === l.code ? 'text-white' : 'text-zinc-300'}`}
            >
              <span className="flex items-center gap-2">
                <span className="text-xs text-zinc-500 uppercase w-5">{l.code}</span>
                {l.native}
              </span>
              {lang === l.code && <Check className="w-3.5 h-3.5 text-cyan-300" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Nav
// ─────────────────────────────────────────────────────────────────
function Nav() {
  const { t } = useLang()
  const { goHome } = useRouter()
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/60 border-b border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
        <button type="button" onClick={goHome} className="flex items-center gap-3 text-left">
          <BrandLogo className="w-10 h-10 object-contain drop-shadow-[0_0_18px_rgba(56,189,248,0.45)]" />
          <div className="leading-tight text-center">
            <div
              className="text-[18px] text-white tracking-[0.18em] pl-[0.18em]"
              style={{ fontFamily: '"ZCOOL XiaoWei", "Noto Serif SC", serif', fontWeight: 400 }}
            >
              数字部落
            </div>
            <div className="text-[10px] uppercase tracking-[0.22em] text-cyan-300/75 mt-0.5">{t('brand.tagline')}</div>
          </div>
        </button>
        <nav className="hidden md:flex items-center gap-5 text-sm text-zinc-300">
          <a href="#discovery" className="hover:text-white">{t('nav.discover')}</a>
          <a href="#leaderboard" className="hover:text-white">{t('nav.score')}</a>
          <a href="#radar" className="hover:text-white">{t('nav.radar')}</a>
          <a href="#calendar" className="hover:text-white">{t('cal.eyebrow')}</a>
          <a href="#score" className="hover:text-white">{t('sc.eyebrow')}</a>
          <a href="#intel" className="hover:text-white">{t('ic.eyebrow')}</a>
          <a href="#wallet" className="hover:text-white">{t('nav.wallet')}</a>
          <a href="#pricing" className="hover:text-white">{t('nav.pricing')}</a>
        </nav>
        <div className="flex items-center gap-2">
          <LangSwitcher />
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-terminal'))}
            className="hidden md:inline-flex items-center gap-2 text-xs text-zinc-300 hover:text-white pl-2.5 pr-2 h-9 rounded-md border border-white/10 hover:border-white/20"
            title={t('term.hint')}
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline text-zinc-500">{t('term.placeholder').split(',')[0]}</span>
            <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 px-1.5 h-5 inline-flex items-center rounded border border-white/10 ml-1">
              ⌘K
            </span>
          </button>
          <button className="inline-flex items-center gap-1.5 text-sm font-medium px-3 h-9 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_24px_rgba(56,189,248,0.35)]">
            {t('nav.launch')} <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  )
}

// ─────────────────────────────────────────────────────────────────
// Hero + KPI strip
// ─────────────────────────────────────────────────────────────────
function Hero() {
  const { t } = useLang()
  const { goDetail } = useRouter()
  const { data: stats } = useQuery<Stats>({
    queryKey: ['stats'],
    queryFn: () => fetch(api('airdrops/stats')).then((r) => r.json()),
  })
  const { data: ticker } = useQuery<{ items: Airdrop[] }>({
    queryKey: ['ticker'],
    queryFn: () => fetch(api('airdrops/leaderboard?limit=30')).then((r) => r.json()),
  })

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[700px] rounded-full bg-gradient-to-br from-cyan-500/20 via-blue-600/15 to-transparent blur-3xl" />
        <div className="absolute top-32 right-10 w-[400px] h-[400px] rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 pt-20 pb-12">
        <div className="inline-flex items-center gap-2 px-3 h-7 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-[11px] text-cyan-200 tracking-[0.2em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {t('hero.live', { n: stats?.active_count ?? '—' })}
        </div>
        <h1 className="mt-6 text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.02]">
          {t('hero.title.l1')} <br />
          {t('hero.title.l2')} <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">{t('hero.title.accent')}</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-300/90">{t('hero.sub')}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#discovery" className="inline-flex items-center gap-2 h-12 px-5 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-medium shadow-[0_0_30px_rgba(56,189,248,0.45)] hover:from-cyan-300 hover:to-blue-400">
            <Rocket className="w-4 h-4" /> {t('hero.cta.primary')}
          </a>
          <a href="#api" className="inline-flex items-center gap-2 h-12 px-5 rounded-md border border-white/15 text-white hover:bg-white/5">
            <Terminal className="w-4 h-4" /> {t('hero.cta.secondary')}
          </a>
          <a href="#vc" className="inline-flex items-center gap-2 h-12 px-5 rounded-md text-zinc-300 hover:text-white">
            {t('hero.cta.tertiary')} <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        {/* KPI strip */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-sm">
          {[
            { label: t('kpi.funding'), value: fmtUSD(stats?.tracked_funding), icon: TrendingUp },
            { label: t('kpi.active'),  value: stats?.active_count ?? '—', icon: Activity },
            { label: t('kpi.claim'),   value: stats?.claimable_count ?? '—', icon: CheckCircle2 },
            { label: t('kpi.tier1'),   value: stats?.tier1_count ?? '—', icon: Sparkles },
          ].map((k) => (
            <div key={k.label} className="bg-black/40 px-6 py-5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                <k.icon className="w-3.5 h-3.5" /> {k.label}
              </div>
              <div className="mt-2 text-2xl font-semibold text-white tabular-nums">{k.value}</div>
            </div>
          ))}
        </div>

        {/* Live ticker */}
        <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-black/40">
          <div className="flex items-center gap-3 px-4 h-9 border-b border-white/5 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            {t('tape.title')}
          </div>
          <div className="relative whitespace-nowrap overflow-hidden">
            <div className="inline-flex animate-[ticker_60s_linear_infinite] py-3">
              {[...(ticker?.items ?? []), ...(ticker?.items ?? [])].map((a, i) => (
                <button
                  type="button"
                  key={i}
                  onClick={() => goDetail(a as any)}
                  className="flex items-center gap-2 px-5 border-r border-white/5 hover:bg-white/[0.04] transition cursor-pointer"
                >
                  <Logo src={a.logo_url} name={a.project_name} size={20} />
                  <span className="text-sm text-white">{a.project_name}</span>
                  <span className={`text-xs font-medium ${scoreColor(a.potential_score)}`}>
                    {a.potential_score}
                  </span>
                  <span className="text-xs text-zinc-500">{fmtUSD(a.total_raise)}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
    </section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Potential Score Leaderboard
// ─────────────────────────────────────────────────────────────────
function Leaderboard() {
  const { t } = useLang()
  const phaseLabel = usePhaseLabel()
  const ago = useTimeAgo()
  const { goDetail } = useRouter()
  const { data, isLoading } = useQuery<{ items: Airdrop[] }>({
    queryKey: ['leaderboard'],
    queryFn: () => fetch(api('airdrops/leaderboard?limit=24')).then((r) => r.json()),
  })
  const items = data?.items ?? []

  return (
    <Section
      id="leaderboard"
      eyebrow={t('lb.eyebrow')}
      title={t('lb.title')}
      sub={t('lb.sub')}
      action={
        <a href="#discovery" className="hidden md:inline-flex items-center gap-1 text-sm text-cyan-300 hover:text-cyan-200">
          {t('lb.seeAll')} <ChevronRight className="w-4 h-4" />
        </a>
      }
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(isLoading ? Array.from({ length: 6 }) : items).map((it: any, i) => {
          const a = it as Airdrop
          return (
            <button
              type="button"
              key={a?.project_id ?? i}
              onClick={() => goDetail(a as any)}
              className="text-left group relative rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] hover:border-cyan-400/30 hover:from-cyan-400/[0.06] transition p-5 cursor-pointer"
            >
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 group-hover:opacity-100 transition" />
              <div className="flex items-start gap-4">
                <ScoreRing score={a?.potential_score ?? 0} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Logo src={a?.logo_url} name={a?.project_name} size={24} />
                    <div className="text-white font-semibold truncate">{a?.project_name ?? '—'}</div>
                    {a?.coin_symbol && (
                      <span className="text-[10px] tracking-wider text-zinc-500 font-medium">
                        ${a.coin_symbol}
                      </span>
                    )}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className={`text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border ${phaseColor(a?.phase_label)}`}>
                      {phaseLabel(a?.phase_label)}
                    </span>
                    {a?.funding_tier && (
                      <span className={`text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border ${tierColor(a.funding_tier)}`}>
                        {a.funding_tier}
                      </span>
                    )}
                    <span className="text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border border-white/10 text-zinc-300">
                      {a?.reward_type ?? 'airdrop'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-xs">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500">{t('col.funding')}</div>
                  <div className="text-white font-medium tabular-nums">{fmtUSD(a?.total_raise)}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500">{t('col.xscore')}</div>
                  <div className="text-white font-medium tabular-nums">{fmtNum(a?.xscore)}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500">{t('col.openTasks')}</div>
                  <div className="text-white font-medium tabular-nums">{a?.task_summary?.open ?? 0}</div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs">
                <div className="text-zinc-500">{t('col.updated', { t: ago(a?.last_status_update) })}</div>
                <span className="inline-flex items-center gap-1 text-cyan-300 group-hover:text-cyan-200">
                  {t('cta.participate')} <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            </button>
          )
        })}
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Discovery Engine
// ─────────────────────────────────────────────────────────────────
function Discovery() {
  const { t } = useLang()
  const phaseLabel = usePhaseLabel()
  const { goDetail } = useRouter()
  const [phase, setPhase] = useState('active,claimable,completed')
  const [taskType, setTaskType] = useState('')
  const [q, setQ] = useState('')
  const [sortBy, setSortBy] = useState<'total_raise' | 'xscore' | 'last_status_update' | 'potential_score'>('potential_score')
  const [pageSize, setPageSize] = useState(48)

  const PHASE_OPTIONS = [
    { id: 'active,claimable,completed', label: t('flt.all') },
    { id: 'active', label: t('flt.live') },
    { id: 'claimable', label: t('flt.claim') },
    { id: 'completed', label: t('flt.dist') },
  ]
  const TASK_OPTIONS = [
    { id: '', label: t('flt.anyTask') },
    { id: 'social', label: 'Social' },
    { id: 'testnet', label: 'Testnet' },
    { id: 'mainnet', label: 'Mainnet' },
    { id: 'staking', label: 'Staking' },
    { id: 'trading', label: 'Trading' },
    { id: 'liquidity', label: 'Liquidity' },
    { id: 'mint-nft', label: 'NFT mint' },
    { id: 'bounty-platforms', label: 'Quests' },
  ]

  const params = useMemo(() => {
    const p = new URLSearchParams()
    p.set('phase', phase)
    p.set('limit', String(pageSize))
    p.set('sort_by', sortBy === 'potential_score' ? 'total_raise' : sortBy)
    if (taskType) p.set('task_type', taskType)
    if (q) p.set('q', q)
    return p.toString()
  }, [phase, taskType, q, sortBy, pageSize])

  const { data, isLoading } = useQuery<{ items: Airdrop[]; meta?: { total?: number } }>({
    queryKey: ['discover', params],
    queryFn: () => fetch(api(`airdrops?${params}`)).then((r) => r.json()),
  })

  const items = useMemo(() => {
    const arr = [...(data?.items ?? [])]
    if (sortBy === 'potential_score') arr.sort((a, b) => b.potential_score - a.potential_score)
    return arr
  }, [data, sortBy])

  return (
    <Section id="discovery" eyebrow={t('dc.eyebrow')} title={t('dc.title')} sub={t('dc.sub')}>
      <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent overflow-hidden">
        <div className="flex flex-wrap items-center gap-2 p-3 border-b border-white/5 bg-black/40">
          <div className="flex items-center gap-1.5 rounded-md bg-black/60 border border-white/10 p-0.5">
            {PHASE_OPTIONS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPhase(p.id)}
                className={`px-3 h-7 rounded text-xs font-medium transition ${phase === p.id ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={t('flt.searchPh')}
              className="h-8 pl-8 pr-3 text-xs bg-black/60 border border-white/10 rounded-md text-white placeholder:text-zinc-500 outline-none focus:border-cyan-400/40 w-44"
            />
          </div>
          <select
            value={taskType}
            onChange={(e) => setTaskType(e.target.value)}
            className="h-8 px-2 text-xs bg-black/60 border border-white/10 rounded-md text-white outline-none focus:border-cyan-400/40"
          >
            {TASK_OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
          </select>
          <div className="ml-auto flex items-center gap-1.5 rounded-md bg-black/60 border border-white/10 p-0.5">
            {([
              ['potential_score', t('sort.score')],
              ['total_raise', t('sort.funding')],
              ['xscore', t('sort.social')],
              ['last_status_update', t('sort.recent')],
            ] as const).map(([k, l]) => (
              <button
                key={k}
                onClick={() => setSortBy(k as any)}
                className={`px-3 h-7 rounded text-xs font-medium ${sortBy === k ? 'bg-white/10 text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(parseInt(e.target.value))}
            className="h-8 px-2 text-xs bg-black/60 border border-white/10 rounded-md text-white outline-none focus:border-cyan-400/40"
          >
            {[24, 48, 100, 300].map((n) => <option key={n} value={n}>{t('flt.show', { n })}</option>)}
          </select>
        </div>
        <div className="px-4 py-2 border-b border-white/5 text-[11px] text-zinc-500 flex items-center justify-between">
          <span>{t('dc.showing', { n: items.length, total: data?.meta?.total ?? items.length })}</span>
          {sortBy === 'potential_score' && <span className="text-cyan-300/70">{t('dc.rankedBy')}</span>}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-[11px] uppercase tracking-[0.15em] text-zinc-500 border-b border-white/5">
                <th className="text-left font-medium px-4 py-3">#</th>
                <th className="text-left font-medium px-4 py-3">{t('col.project')}</th>
                <th className="text-left font-medium px-4 py-3">{t('col.phase')}</th>
                <th className="text-right font-medium px-4 py-3">{t('col.funding')}</th>
                <th className="text-right font-medium px-4 py-3">{t('col.xscore')}</th>
                <th className="text-right font-medium px-4 py-3">{t('col.tasks')}</th>
                <th className="text-right font-medium px-4 py-3">{t('col.score')}</th>
                <th className="text-right font-medium px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {(isLoading ? Array.from({ length: 8 }) : items).map((it: any, i) => {
                const a = it as Airdrop
                return (
                  <tr
                    key={a?.project_id ?? i}
                    onClick={() => goDetail(a as any)}
                    className="border-b border-white/[0.04] hover:bg-white/[0.02] transition cursor-pointer"
                  >
                    <td className="px-4 py-3 text-zinc-500 tabular-nums w-10">{String(i + 1).padStart(2, '0')}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <Logo src={a?.logo_url} name={a?.project_name} size={28} />
                        <div className="min-w-0">
                          <div className="text-white truncate font-medium">{a?.project_name ?? '—'}</div>
                          <div className="text-[11px] text-zinc-500 truncate">
                            {a?.task_summary?.types?.slice(0, 3).join(' · ') || a?.reward_type || '—'}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border ${phaseColor(a?.phase_label)}`}>
                        {phaseLabel(a?.phase_label)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-white">{fmtUSD(a?.total_raise)}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-zinc-300">{fmtNum(a?.xscore)}</td>
                    <td className="px-4 py-3 text-right tabular-nums">
                      <span className="text-emerald-300">{a?.task_summary?.open ?? 0}</span>
                      <span className="text-zinc-600">/{a?.task_summary?.total ?? 0}</span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className={`tabular-nums font-semibold ${scoreColor(a?.potential_score ?? 0)}`}>
                        {a?.potential_score ?? '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <span className="inline-flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200">
                        {t('cta.open')} <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Claim Zone + Snapshot Radar
// ─────────────────────────────────────────────────────────────────
const DAY = 86_400
const daysSinceUnix = (ts?: number) => {
  if (!ts) return null
  const now = Math.floor(Date.now() / 1000)
  return Math.max(0, Math.floor((now - ts) / DAY))
}

const rewardMeta = (rt?: string) => {
  const k = (rt || '').toUpperCase()
  if (k === 'TOKEN' || k === 'COIN')   return { icon: Coins,     key: 'cz.reward.token',  cls: 'text-amber-200 bg-amber-400/10 border-amber-400/25' }
  if (k === 'POINTS' || k === 'XP')    return { icon: Sparkles,  key: 'cz.reward.points', cls: 'text-violet-200 bg-violet-500/10 border-violet-400/25' }
  if (k === 'NFT')                     return { icon: ImageIcon, key: 'cz.reward.nft',    cls: 'text-fuchsia-200 bg-fuchsia-500/10 border-fuchsia-400/25' }
  return { icon: Gift, key: 'cz.reward.other', cls: 'text-zinc-300 bg-white/5 border-white/15' }
}

function ProbBar({ pct }: { pct: number }) {
  const w = Math.max(0, Math.min(100, Math.round(pct)))
  return (
    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-sky-400 transition-all"
        style={{ width: `${w}%` }}
      />
    </div>
  )
}

function ClaimZone() {
  const { t } = useLang()
  const phaseLabel = usePhaseLabel()
  const { goDetail } = useRouter()
  const { data: claim } = useQuery<{ items: Airdrop[] }>({
    queryKey: ['claimable'],
    queryFn: () => fetch(api('airdrops/claimable')).then((r) => r.json()),
  })
  const { data: radar } = useQuery<{ items: Airdrop[] }>({
    queryKey: ['radar'],
    queryFn: () => fetch(api('airdrops/snapshot-radar?limit=40')).then((r) => r.json()),
  })

  const [claimSort, setClaimSort] = useState<'latest' | 'funded'>('latest')
  const [radarSort, setRadarSort] = useState<'score' | 'funded'>('score')

  // ── Claim aggregates
  const claimItems = claim?.items ?? []
  const claimTotalRaise = claimItems.reduce((acc, x) => acc + (x.total_raise || 0), 0)
  const claimTier1 = claimItems.filter((x) => x.funding_tier === 'Tier 1').length
  const claimFresh = claimItems.filter((x) => (daysSinceUnix(x.last_status_update) ?? 99) <= 7).length

  const claimSorted = [...claimItems].sort((a, b) =>
    claimSort === 'funded'
      ? (b.total_raise || 0) - (a.total_raise || 0)
      : (b.last_status_update || 0) - (a.last_status_update || 0),
  )

  // ── Radar aggregates
  const radarItems = radar?.items ?? []
  const avgProb = radarItems.length
    ? Math.round(
        (radarItems.reduce((acc, x) => acc + (x.snapshot_probability || 0), 0) / radarItems.length) * 100,
      )
    : 0
  const radarOpenTasks = radarItems.reduce((acc, x) => acc + (x.task_summary?.open || 0), 0)
  const radarImminent = radarItems.filter((x) => (x.snapshot_probability || 0) >= 0.9).length

  const radarSorted = [...radarItems].sort((a, b) =>
    radarSort === 'funded'
      ? (b.total_raise || 0) - (a.total_raise || 0)
      : (b.snapshot_probability || 0) - (a.snapshot_probability || 0),
  )

  return (
    <Section id="radar" eyebrow={t('cz.eyebrow')} title={t('cz.title')} sub={t('cz.sub')}>
      <div className="grid lg:grid-cols-2 gap-6">
        {/* ─── CLAIM ZONE ─── */}
        <div className="rounded-2xl border border-amber-400/20 bg-gradient-to-br from-amber-500/[0.07] to-transparent overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
              <span className="text-sm font-medium text-white">{t('cz.claim')}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-amber-200/80 px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">
                {t('cz.actionReq')}
              </span>
            </div>
            <span className="text-xs text-zinc-500">{t('cz.live', { n: claimItems.length })}</span>
          </div>

          {/* KPI strip */}
          <div className="grid grid-cols-3 divide-x divide-white/5 border-b border-white/5">
            <div className="px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t('cz.kpi.value')}</div>
              <div className="mt-1 text-base font-semibold text-amber-200 tabular-nums">{fmtUSD(claimTotalRaise)}</div>
            </div>
            <div className="px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t('cz.kpi.tier1')}</div>
              <div className="mt-1 text-base font-semibold text-cyan-200 tabular-nums">{claimTier1}</div>
            </div>
            <div className="px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t('cz.kpi.fresh')}</div>
              <div className="mt-1 text-base font-semibold text-emerald-300 tabular-nums">{claimFresh}</div>
            </div>
          </div>

          {/* Sort tabs */}
          <div className="flex items-center gap-1 px-4 py-2 border-b border-white/5">
            {([
              ['latest', t('cz.sort.latest')],
              ['funded', t('cz.sort.funded')],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setClaimSort(k as 'latest' | 'funded')}
                className={`text-[11px] px-2.5 h-7 rounded-md border transition ${
                  claimSort === k
                    ? 'bg-amber-400/15 border-amber-400/30 text-amber-100'
                    : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <ul className="divide-y divide-white/5 flex-1">
            {claimSorted.slice(0, 12).map((a, i) => {
              const days = daysSinceUnix(a.last_status_update)
              const reward = rewardMeta(a.reward_type)
              const RIcon = reward.icon
              const isFresh = days !== null && days <= 7
              return (
                <li key={a.project_id ?? i}>
                  <button
                    type="button"
                    onClick={() => goDetail(a as any)}
                    className="group w-full flex items-center gap-3 px-5 py-3 hover:bg-white/[0.03] text-left"
                  >
                    <Logo src={a.logo_url} name={a.project_name} size={36} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="text-white font-medium truncate">{a.project_name}</div>
                        {a.coin_symbol && <span className="text-[10px] text-zinc-500">${a.coin_symbol}</span>}
                        {a.funding_tier && (
                          <span className={`text-[9px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center rounded border ${tierColor(a.funding_tier)}`}>
                            {a.funding_tier}
                          </span>
                        )}
                        {isFresh && (
                          <span className="text-[9px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center rounded bg-emerald-400/10 text-emerald-300 border border-emerald-400/25">
                            {t('cz.fresh')}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-[11px] text-zinc-500">
                        <span className={`inline-flex items-center gap-1 px-1.5 h-4 rounded border ${reward.cls}`}>
                          <RIcon className="w-2.5 h-2.5" />
                          {t(reward.key as any)}
                        </span>
                        <span className="text-zinc-600">·</span>
                        <span className="tabular-nums">{fmtUSD(a.total_raise)}</span>
                        {days !== null && (
                          <>
                            <span className="text-zinc-600">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-2.5 h-2.5" />
                              {days === 0 ? t('cz.today') : t('cz.daysAgo', { n: days })}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    <span className="text-xs text-amber-300 group-hover:text-amber-200 inline-flex items-center gap-1 shrink-0">
                      {t('cz.claimCta')} <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </button>
                </li>
              )
            })}
            {!claimItems.length && (
              <li className="px-5 py-10 text-center text-sm text-zinc-500">{t('cz.empty')}</li>
            )}
          </ul>
        </div>

        {/* ─── SNAPSHOT RADAR ─── */}
        <div className="rounded-2xl border border-sky-400/20 bg-gradient-to-br from-sky-500/[0.07] to-transparent overflow-hidden flex flex-col">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Radar className="w-4 h-4 text-sky-300" />
              <span className="text-sm font-medium text-white">{t('cz.radar')}</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-sky-200/80 px-2 py-0.5 rounded bg-sky-400/10 border border-sky-400/20">
                {t('cz.highProb')}
              </span>
            </div>
            <span className="text-xs text-zinc-500">{t('cz.watching', { n: radarItems.length })}</span>
          </div>

          {/* KPI strip */}
          <div className="grid grid-cols-3 divide-x divide-white/5 border-b border-white/5">
            <div className="px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t('cz.kpi.avgProb')}</div>
              <div className="mt-1 text-base font-semibold text-sky-200 tabular-nums">{avgProb}%</div>
            </div>
            <div className="px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t('cz.kpi.tasks')}</div>
              <div className="mt-1 text-base font-semibold text-emerald-300 tabular-nums">{radarOpenTasks}</div>
            </div>
            <div className="px-4 py-3">
              <div className="text-[10px] uppercase tracking-[0.18em] text-zinc-500">{t('cz.kpi.imminent')}</div>
              <div className="mt-1 text-base font-semibold text-rose-300 tabular-nums">{radarImminent}</div>
            </div>
          </div>

          {/* Sort tabs */}
          <div className="flex items-center gap-1 px-4 py-2 border-b border-white/5">
            {([
              ['score',  t('cz.sort.score')],
              ['funded', t('cz.sort.funded')],
            ] as const).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setRadarSort(k as 'score' | 'funded')}
                className={`text-[11px] px-2.5 h-7 rounded-md border transition ${
                  radarSort === k
                    ? 'bg-sky-400/15 border-sky-400/30 text-sky-100'
                    : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <ul className="divide-y divide-white/5 flex-1">
            {radarSorted.slice(0, 12).map((a, i) => {
              const probPct = Math.round((a.snapshot_probability ?? 0) * 100)
              const imminent = probPct >= 90
              return (
                <li key={a.project_id ?? i}>
                  <button
                    type="button"
                    onClick={() => goDetail(a as any)}
                    className="group w-full flex items-start gap-3 px-5 py-3 hover:bg-white/[0.03] text-left"
                  >
                    <Logo src={a.logo_url} name={a.project_name} size={36} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <div className="text-white font-medium truncate">{a.project_name}</div>
                        {a.coin_symbol && <span className="text-[10px] text-zinc-500">${a.coin_symbol}</span>}
                        {a.funding_tier && (
                          <span className={`text-[9px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center rounded border ${tierColor(a.funding_tier)}`}>
                            {a.funding_tier}
                          </span>
                        )}
                        {imminent && (
                          <span className="text-[9px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center gap-1 rounded bg-rose-400/10 text-rose-200 border border-rose-400/25">
                            <Zap className="w-2.5 h-2.5" />{t('cz.imminent')}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5">
                        <ProbBar pct={probPct} />
                      </div>
                      <div className="mt-1.5 flex items-center gap-2 text-[11px] text-zinc-500">
                        <span className="inline-flex items-center gap-1 text-emerald-300/80">
                          <Target className="w-2.5 h-2.5" />
                          {a.task_summary?.open ?? 0}
                        </span>
                        <span className="text-zinc-600">·</span>
                        <span className="tabular-nums">{fmtUSD(a.total_raise)}</span>
                        <span className="text-zinc-600">·</span>
                        <span>{phaseLabel(a.phase_label)}</span>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className={`text-base font-semibold tabular-nums ${imminent ? 'text-rose-300' : 'text-sky-300'}`}>
                        {probPct}%
                      </div>
                      <div className="text-[10px] text-zinc-500 uppercase tracking-wider">{t('cz.prob')}</div>
                    </div>
                  </button>
                </li>
              )
            })}
            {!radarItems.length && (
              <li className="px-5 py-10 text-center text-sm text-zinc-500">{t('cz.empty.radar')}</li>
            )}
          </ul>
        </div>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// TGE / Claim Calendar
// ─────────────────────────────────────────────────────────────────
type CalEvent = {
  kind: 'TASK_DEADLINE' | 'CLAIM_OPEN' | 'TGE'
  ts: number
  title: string
  task_type?: string
  external_link?: string
  time_minutes?: number
  project: {
    project_id: string
    project_name: string
    coin_symbol?: string
    logo_url?: string
    funding_tier?: string | null
    total_raise?: number
    status?: string
  }
}

const KIND_META = {
  TASK_DEADLINE: { color: 'amber',   bg: 'bg-amber-400/10 border-amber-400/25 text-amber-200',   icon: Clock },
  CLAIM_OPEN:    { color: 'emerald', bg: 'bg-emerald-400/10 border-emerald-400/25 text-emerald-200', icon: Gift },
  TGE:           { color: 'cyan',    bg: 'bg-cyan-400/10 border-cyan-400/25 text-cyan-200',     icon: Rocket },
} as const

function fmtRelDays(ts: number, t: (k: any, vars?: any) => string) {
  const now = Math.floor(Date.now() / 1000)
  const days = Math.floor((ts - now) / 86_400)
  if (days <= 0) return t('cal.today')
  if (days === 1) return t('cal.tomorrow')
  return t('cal.in', { n: days })
}

function fmtMonthDay(ts: number) {
  const d = new Date(ts * 1000)
  return d.toLocaleString('en', { month: 'short', day: '2-digit' })
}

function TGECalendar() {
  const { t } = useLang()
  const { goDetail } = useRouter()
  const { data } = useQuery<{ events: CalEvent[]; counts: { total: number; task_deadline: number; claim_open: number; tge: number } }>({
    queryKey: ['calendar'],
    queryFn: () => fetch(api('airdrops/calendar?days=45')).then((r) => r.json()),
  })

  const [filter, setFilter] = useState<'all' | 'TASK_DEADLINE' | 'CLAIM_OPEN' | 'TGE'>('all')
  const events = data?.events ?? []
  const filtered = filter === 'all' ? events : events.filter((e) => e.kind === filter)

  const filterTabs: Array<['all' | 'TASK_DEADLINE' | 'CLAIM_OPEN' | 'TGE', string, number]> = [
    ['all',           t('cal.kpi.events'), data?.counts.total ?? 0],
    ['TASK_DEADLINE', t('cal.kind.task'),  data?.counts.task_deadline ?? 0],
    ['CLAIM_OPEN',    t('cal.kind.claim'), data?.counts.claim_open ?? 0],
    ['TGE',           t('cal.kind.tge'),   data?.counts.tge ?? 0],
  ]

  return (
    <Section id="calendar" eyebrow={t('cal.eyebrow')} title={t('cal.title')} sub={t('cal.sub')}>
      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.04] to-transparent overflow-hidden">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5 flex-wrap">
          {filterTabs.map(([k, label, n]) => (
            <button
              key={k}
              type="button"
              onClick={() => setFilter(k)}
              className={`text-[11px] px-3 h-8 rounded-md border inline-flex items-center gap-2 transition ${
                filter === k
                  ? 'bg-cyan-400/15 border-cyan-400/30 text-cyan-100'
                  : 'border-white/10 text-zinc-400 hover:text-white hover:border-white/20'
              }`}
            >
              {label} <span className="tabular-nums opacity-70">{n}</span>
            </button>
          ))}
        </div>
        <ul className="divide-y divide-white/5 max-h-[640px] overflow-y-auto">
          {filtered.slice(0, 80).map((e, i) => {
            const meta = KIND_META[e.kind]
            const Icon = meta.icon
            const days = Math.max(0, Math.floor((e.ts - Date.now() / 1000) / 86_400))
            const urgent = days <= 2
            const isTask = e.kind === 'TASK_DEADLINE'
            return (
              <li key={`${e.project.project_id}-${e.ts}-${i}`}>
                <div className="grid grid-cols-[88px_1fr_auto] items-center gap-4 px-5 py-3 hover:bg-white/[0.02]">
                  {/* date strip */}
                  <div className={`text-center ${urgent ? 'text-rose-300' : 'text-zinc-300'}`}>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{fmtMonthDay(e.ts)}</div>
                    <div className="text-sm font-semibold tabular-nums mt-0.5">{fmtRelDays(e.ts, t)}</div>
                  </div>

                  <button
                    type="button"
                    onClick={() => goDetail({
                      project_id: e.project.project_id,
                      project_name: e.project.project_name,
                      coin_symbol: e.project.coin_symbol,
                      logo_url: e.project.logo_url,
                    } as any)}
                    className="flex items-center gap-3 min-w-0 text-left"
                  >
                    <Logo src={e.project.logo_url} name={e.project.project_name} size={32} />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`text-[9px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center gap-1 rounded border ${meta.bg}`}>
                          <Icon className="w-2.5 h-2.5" />
                          {e.kind === 'TASK_DEADLINE' ? t('cal.kind.task') : e.kind === 'CLAIM_OPEN' ? t('cal.kind.claim') : t('cal.kind.tge')}
                        </span>
                        <span className="text-white font-medium truncate">{e.project.project_name}</span>
                        {e.project.coin_symbol && <span className="text-[10px] text-zinc-500">${e.project.coin_symbol}</span>}
                        {e.project.funding_tier && (
                          <span className={`text-[9px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center rounded border ${tierColor(e.project.funding_tier)}`}>
                            {e.project.funding_tier}
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[11px] text-zinc-500 truncate">
                        {isTask ? `${e.task_type ?? '—'} · ${e.title}` : e.title}
                        {e.time_minutes ? ` · ~${e.time_minutes}m` : ''}
                      </div>
                    </div>
                  </button>

                  {isTask && e.external_link ? (
                    <a
                      href={e.external_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-amber-300 hover:text-amber-200 inline-flex items-center gap-1 shrink-0 px-2 h-7 rounded border border-amber-400/25 hover:border-amber-300/40 bg-amber-400/5"
                    >
                      {t('cal.openTask')} <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-zinc-600" />
                  )}
                </div>
              </li>
            )
          })}
          {!filtered.length && (
            <li className="px-5 py-12 text-center text-sm text-zinc-500">{t('cal.empty')}</li>
          )}
        </ul>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Potential Score Engine — explainer with live example
// ─────────────────────────────────────────────────────────────────
type ScoreComponent = { key: string; weight: number; raw: number; contribution: number; detail: string }
type ScoreBreakdown = {
  project: { project_id: string; project_name: string; coin_symbol?: string; logo_url?: string; status: string }
  score: number
  components: ScoreComponent[]
}

const COMP_COLOR: Record<string, string> = {
  funding:  'from-cyan-400 to-blue-500',
  social:   'from-fuchsia-400 to-pink-500',
  audience: 'from-violet-400 to-indigo-500',
  tasks:    'from-emerald-400 to-teal-500',
  stage:    'from-amber-400 to-orange-500',
}

function ScoreEngine() {
  const { t } = useLang()
  const { goDetail } = useRouter()
  const { data } = useQuery<ScoreBreakdown>({
    queryKey: ['score-breakdown'],
    queryFn: () => fetch(api('airdrops/score-breakdown')).then((r) => r.json()),
  })

  const compLabel = (k: string) =>
    ({ funding: t('sc.comp.funding'), social: t('sc.comp.social'), audience: t('sc.comp.audience'), tasks: t('sc.comp.tasks'), stage: t('sc.comp.stage') } as any)[k] || k

  return (
    <Section id="score" eyebrow={t('sc.eyebrow')} title={t('sc.title')} sub={t('sc.sub')}>
      <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-6">
        {/* Formula card */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.05] via-transparent to-blue-500/[0.05] p-6 md:p-7">
          <div className="text-[11px] uppercase tracking-[0.25em] text-zinc-500 mb-3">{t('sc.formula')}</div>
          <div className="space-y-3">
            {[
              { key: 'funding',  weight: 0.30 },
              { key: 'social',   weight: 0.22 },
              { key: 'stage',    weight: 0.20 },
              { key: 'tasks',    weight: 0.18 },
              { key: 'audience', weight: 0.10 },
            ].map((c) => (
              <div key={c.key}>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white">{compLabel(c.key)}</span>
                  <span className="text-zinc-500 tabular-nums">{Math.round(c.weight * 100)}%</span>
                </div>
                <div className="mt-1.5 h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${COMP_COLOR[c.key]}`}
                    style={{ width: `${c.weight * 100 / 0.30 * 0.85}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-white/5 text-[11px] text-zinc-500 leading-relaxed font-mono">
            score = 0.30·funding + 0.22·social + 0.20·stage + 0.18·tasks + 0.10·audience
          </div>
        </div>

        {/* Live example */}
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/[0.04] via-transparent to-cyan-500/[0.04] p-6 md:p-7">
          <div className="flex items-center justify-between mb-4">
            <div className="text-[11px] uppercase tracking-[0.25em] text-zinc-500">{t('sc.live')}</div>
            {data && (
              <button
                type="button"
                onClick={() => goDetail({
                  project_id: data.project.project_id,
                  project_name: data.project.project_name,
                  coin_symbol: data.project.coin_symbol,
                  logo_url: data.project.logo_url,
                } as any)}
                className="text-[11px] text-cyan-300 hover:text-cyan-200 inline-flex items-center gap-1"
              >
                {data.project.project_name} <ArrowUpRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            {data && <Logo src={data.project.logo_url} name={data.project.project_name} size={56} />}
            <div className="min-w-0 flex-1">
              <div className="text-2xl font-semibold text-white truncate">{data?.project.project_name ?? '—'}</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-0.5">{data?.project.status}</div>
            </div>
            <div className="text-right">
              <div className="text-5xl font-semibold text-emerald-300 tabular-nums leading-none">{data?.score ?? '—'}</div>
              <div className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] mt-1">/ 100</div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 text-xs">
            <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{t('sc.contrib')}</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 text-right">{t('sc.weight')}</div>
            {(data?.components ?? []).map((c) => (
              <div key={c.key} className="contents">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">{compLabel(c.key)}</span>
                    <span className="text-zinc-500 tabular-nums">+{(c.contribution * 100).toFixed(1)}</span>
                  </div>
                  <div className="mt-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${COMP_COLOR[c.key]}`}
                      style={{ width: `${Math.min(100, c.raw * 100)}%` }}
                    />
                  </div>
                  <div className="mt-1 text-[10px] text-zinc-600">{c.detail}</div>
                </div>
                <div className="text-[10px] text-zinc-500 text-right tabular-nums self-start mt-0.5">
                  ×{(c.weight * 100).toFixed(0)}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Launch Terminal — global ⌘K command palette
// ─────────────────────────────────────────────────────────────────
type CmdItem = {
  category: 'projects' | 'nav' | 'cmd'
  label: string
  hint?: string
  onSelect: () => void
  logo?: string
}

function LaunchTerminal() {
  const { t, lang, setLang } = useLang()
  const { goDetail } = useRouter()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const queryClient = useQueryClient()

  // Hotkey + custom event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isK = e.key === 'k' || e.key === 'K'
      if (isK && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === 'Escape') {
        setOpen(false)
      }
    }
    const onEvt = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('open-terminal' as any, onEvt)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('open-terminal' as any, onEvt)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQ('')
      setCursor(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [open])

  // Project search source — reuse leaderboard cache for instant matches
  const { data: lbData } = useQuery<{ items: Airdrop[] }>({
    queryKey: ['leaderboard'],
    queryFn: () => fetch(api('airdrops/leaderboard?limit=24')).then((r) => r.json()),
  })

  const sections = [
    { id: 'leaderboard', label: t('nav.score') },
    { id: 'discovery',   label: t('nav.discover') },
    { id: 'radar',       label: t('nav.radar') },
    { id: 'calendar',    label: t('cal.kind.tge') + ' / ' + t('cal.kind.claim') },
    { id: 'score',       label: t('sc.eyebrow') },
    { id: 'wallet',      label: t('nav.wallet') },
    { id: 'intel',       label: t('ic.eyebrow') },
    { id: 'vc',          label: t('nav.vc') },
    { id: 'api',         label: t('nav.api') },
    { id: 'pricing',     label: t('nav.pricing') },
  ]

  const allItems: CmdItem[] = [
    ...(lbData?.items ?? []).map((p) => ({
      category: 'projects' as const,
      label: p.project_name,
      hint: p.coin_symbol ? `$${p.coin_symbol}` : undefined,
      logo: p.logo_url,
      onSelect: () => {
        goDetail(p as any)
        setOpen(false)
      },
    })),
    ...sections.map((s) => ({
      category: 'nav' as const,
      label: s.label,
      hint: '#' + s.id,
      onSelect: () => {
        setOpen(false)
        const el = document.getElementById(s.id)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      },
    })),
    {
      category: 'cmd' as const,
      label: t('term.cmd.refresh'),
      hint: 'R',
      onSelect: () => { queryClient.invalidateQueries(); setOpen(false) },
    },
    {
      category: 'cmd' as const,
      label: t('term.cmd.lang'),
      hint: lang.toUpperCase(),
      onSelect: () => {
        const ix = LANGS.findIndex((l) => l === lang)
        setLang(LANGS[(ix + 1) % LANGS.length] as Lang)
      },
    },
  ]

  const needle = q.trim().toLowerCase()
  const filtered = needle
    ? allItems.filter((i) =>
        i.label.toLowerCase().includes(needle) ||
        (i.hint || '').toLowerCase().includes(needle))
    : allItems

  // Group by category
  const groups: Array<{ key: 'projects' | 'nav' | 'cmd'; label: string; items: CmdItem[] }> = [
    { key: 'projects', label: t('term.cat.projects'), items: filtered.filter((i) => i.category === 'projects') },
    { key: 'nav',      label: t('term.cat.nav'),      items: filtered.filter((i) => i.category === 'nav') },
    { key: 'cmd',      label: t('term.cat.cmd'),      items: filtered.filter((i) => i.category === 'cmd') },
  ].filter((g) => g.items.length > 0)

  const flat = groups.flatMap((g) => g.items)
  const safeCursor = Math.min(cursor, Math.max(0, flat.length - 1))

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setCursor((c) => Math.min(flat.length - 1, c + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setCursor((c) => Math.max(0, c - 1)) }
    else if (e.key === 'Enter') { e.preventDefault(); flat[safeCursor]?.onSelect() }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
      onClick={() => setOpen(false)}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-[640px] rounded-2xl border border-white/10 bg-[#0a0d12] shadow-[0_0_60px_rgba(56,189,248,0.18)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
          <Terminal className="w-4 h-4 text-cyan-300" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => { setQ(e.target.value); setCursor(0) }}
            onKeyDown={onKeyDown}
            placeholder={t('term.placeholder')}
            className="flex-1 bg-transparent outline-none text-sm text-white placeholder-zinc-600"
          />
          <span className="text-[10px] uppercase tracking-[0.18em] text-zinc-500 px-1.5 h-5 inline-flex items-center rounded border border-white/10">
            ESC
          </span>
        </div>
        <div className="max-h-[60vh] overflow-y-auto py-2">
          {groups.length === 0 && (
            <div className="px-4 py-8 text-center text-sm text-zinc-500">{t('term.empty')}</div>
          )}
          {(() => {
            let runningIndex = 0
            return groups.map((g) => (
              <div key={g.key} className="px-2">
                <div className="px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-zinc-500">{g.label}</div>
                {g.items.map((it) => {
                  const idx = runningIndex++
                  const active = idx === safeCursor
                  return (
                    <button
                      key={`${g.key}-${idx}`}
                      type="button"
                      onMouseEnter={() => setCursor(idx)}
                      onClick={() => it.onSelect()}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left ${
                        active ? 'bg-cyan-400/10 text-white' : 'text-zinc-300 hover:bg-white/[0.03]'
                      }`}
                    >
                      {g.key === 'projects' ? (
                        <Logo src={it.logo} name={it.label} size={22} />
                      ) : g.key === 'nav' ? (
                        <ChevronRight className="w-4 h-4 text-zinc-500" />
                      ) : (
                        <Zap className="w-4 h-4 text-amber-300" />
                      )}
                      <span className="text-sm truncate flex-1">{it.label}</span>
                      {it.hint && (
                        <span className="text-[10px] text-zinc-500 tabular-nums">{it.hint}</span>
                      )}
                    </button>
                  )
                })}
              </div>
            ))
          })()}
        </div>
        <div className="px-4 py-2 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500 uppercase tracking-[0.2em]">
          <span>↑↓ {t('term.kbd.open').toLowerCase()} · ↵ select</span>
          <span>⌘K</span>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Intelligence Center umbrella header
// ─────────────────────────────────────────────────────────────────
function IntelHeader() {
  const { t } = useLang()
  return (
    <div id="intel" className="px-6 md:px-10 lg:px-16 pt-16 md:pt-24 -mb-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.3em] uppercase text-cyan-300/80 mb-3">
          <span className="w-6 h-px bg-cyan-400/60" />{t('ic.eyebrow')}
        </div>
        <h2 className="text-3xl md:text-4xl font-semibold text-white tracking-tight max-w-3xl">{t('ic.title')}</h2>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Wallet Intelligence
// ─────────────────────────────────────────────────────────────────
function WalletIntel() {
  const { t } = useLang()
  const features = [
    { icon: Gauge,    label: t('wi.feat.farm'),   desc: t('wi.feat.farmDesc') },
    { icon: Target,   label: t('wi.feat.elig'),   desc: t('wi.feat.eligDesc') },
    { icon: Shield,   label: t('wi.feat.sybil'),  desc: t('wi.feat.sybilDesc') },
    { icon: Wallet,   label: t('wi.feat.hist'),   desc: t('wi.feat.histDesc') },
    { icon: BarChart3,label: t('wi.feat.port'),   desc: t('wi.feat.portDesc') },
    { icon: Bot,      label: t('wi.feat.ai'),     desc: t('wi.feat.aiDesc') },
  ]
  return (
    <Section id="wallet" eyebrow={t('wi.eyebrow')} title={t('wi.title')} sub={t('wi.sub')}>
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.06] via-transparent to-blue-500/[0.06] p-6 md:p-8 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-cyan-400 to-blue-600 grid place-items-center">
              <Wallet className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="text-white font-medium">0x7a3f…c21d</div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{t('wi.whaleTier')}</div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{t('wi.farmScore')}</div>
              <div className="mt-1 text-3xl font-semibold text-emerald-300 tabular-nums">82</div>
              <div className="h-1.5 mt-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: '82%' }} />
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{t('wi.sybil')}</div>
              <div className="mt-1 text-3xl font-semibold text-emerald-300 tabular-nums">{t('wi.low')}</div>
              <div className="h-1.5 mt-2 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500" style={{ width: '18%' }} />
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{t('wi.lifetime')}</div>
              <div className="mt-1 text-3xl font-semibold text-white tabular-nums">$48,329</div>
              <div className="text-[11px] text-emerald-300 mt-1">{t('wi.lastDays')}</div>
            </div>
          </div>

          <div className="mt-8 rounded-lg border border-white/5 bg-black/30 p-4">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cyan-300">
              <Sparkles className="w-3 h-3" /> {t('wi.aiAlpha')}
            </div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-400" /> {t('wi.alpha1')}</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-400" /> {t('wi.alpha2')}</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-cyan-400" /> {t('wi.alpha3')}</li>
            </ul>
          </div>

          <button className="mt-6 inline-flex items-center gap-2 h-10 px-4 rounded-md bg-white text-black font-medium hover:bg-zinc-100">
            <Wallet className="w-4 h-4" /> {t('wi.connect')}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
          {features.map((f) => (
            <div key={f.label} className="rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-cyan-400/30 hover:bg-cyan-400/[0.04] transition">
              <f.icon className="w-4 h-4 text-cyan-300" />
              <div className="mt-3 text-white font-medium">{f.label}</div>
              <div className="mt-1 text-xs text-zinc-400">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Mindshare
// ─────────────────────────────────────────────────────────────────
function Mindshare() {
  const { t } = useLang()
  const { data } = useQuery<{ items: Mind[] }>({
    queryKey: ['mind24'],
    queryFn: () => fetch(api('intel/mindshare?range=24h&limit=8')).then((r) => r.json()),
  })
  const items = data?.items ?? []

  return (
    <Section eyebrow={t('ms.eyebrow')} title={t('ms.title')} sub={t('ms.sub')}>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {items.slice(0, 8).map((m) => (
          <div key={m.rank} className="rounded-xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-5 hover:border-cyan-400/30 transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">#{m.rank}</span>
              {m.sentiment && (
                <span className={`text-[10px] uppercase tracking-wider px-1.5 h-5 inline-flex items-center rounded border ${m.sentiment === 'positive' ? 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10' : m.sentiment === 'negative' ? 'text-rose-300 border-rose-400/30 bg-rose-400/10' : 'text-zinc-300 border-white/10'}`}>
                  {m.sentiment}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Logo src={m.avatar_url} name={m.project_name} size={32} />
              <div className="min-w-0">
                <div className="text-white font-medium truncate">{m.project_name ?? '—'}</div>
                <div className="text-[11px] text-zinc-500 truncate">
                  {m.handle ? `@${m.handle}` : (m.symbol ? `$${m.symbol}` : '')}
                </div>
              </div>
            </div>
            <div className="mt-3 text-[11px] text-zinc-500 truncate">
              {m.tags?.slice(0, 2).join(' · ') || ''}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// VC Hub
// ─────────────────────────────────────────────────────────────────
function VCHub() {
  const { t } = useLang()
  const { data } = useQuery<{ items: Fund[] }>({
    queryKey: ['funds'],
    queryFn: () => fetch(api('intel/funds?limit=8')).then((r) => r.json()),
  })
  const items = data?.items ?? []

  const cards = [
    { icon: Eye,       k: 'early' },
    { icon: LineChart, k: 'tge' },
    { icon: Globe,     k: 'eco' },
    { icon: Database,  k: 'fnd' },
    { icon: Activity,  k: 'whale' },
    { icon: Newspaper, k: 'res' },
  ]

  return (
    <Section id="vc" eyebrow={t('vc.eyebrow')} title={t('vc.title')} sub={t('vc.sub')}>
      <div className="grid lg:grid-cols-[1fr_1fr] gap-6">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-blue-500/[0.06] to-transparent overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-blue-300" />
              <span className="text-sm font-medium text-white">{t('vc.topFunds')}</span>
            </div>
            <span className="text-xs text-zinc-500">{t('vc.rankedBy')}</span>
          </div>
          <ul className="divide-y divide-white/5">
            {items.slice(0, 6).map((f, i) => (
              <li key={f.id ?? i} className="flex items-center gap-3 px-5 py-3 hover:bg-white/[0.02]">
                <span className="w-6 text-zinc-500 text-sm tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <Logo src={f.image} name={f.name} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="text-white font-medium truncate">{f.name}</div>
                  <div className="text-[11px] text-zinc-500 truncate">
                    {t('vc.tier', { n: f.invested_projects_count ?? '—', t: f.tier ?? '—' })}
                  </div>
                </div>
                <div className="hidden sm:flex -space-x-2">
                  {(f.top_projects ?? []).slice(0, 4).map((p, j) => (
                    p.project_image ? (
                      <img key={p.project_id ?? j} src={p.project_image} alt="" className="w-6 h-6 rounded-md ring-2 ring-black object-cover" />
                    ) : null
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 content-start">
          {cards.map((c) => (
            <div key={c.k} className="rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-blue-400/30 hover:bg-blue-400/[0.04] transition">
              <c.icon className="w-4 h-4 text-blue-300" />
              <div className="mt-3 text-white font-medium">{t(`vc.feat.${c.k}` as any)}</div>
              <div className="mt-1 text-xs text-zinc-400">{t(`vc.feat.${c.k}Desc` as any)}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// News
// ─────────────────────────────────────────────────────────────────
function NewsWire() {
  const { t } = useLang()
  const ago = useTimeAgo()
  const { data } = useQuery<{ items: News[] }>({
    queryKey: ['news'],
    queryFn: () => fetch(api('intel/news?limit=8')).then((r) => r.json()),
  })
  const items = data?.items ?? []

  return (
    <Section eyebrow={t('nw.eyebrow')} title={t('nw.title')} sub={t('nw.sub')}>
      <div className="grid md:grid-cols-2 gap-4">
        {items.slice(0, 6).map((n) => (
          <a key={n.id} href={n.url} target="_blank" rel="noreferrer"
            className="group rounded-xl border border-white/10 bg-white/[0.02] p-5 hover:border-cyan-400/30 hover:bg-cyan-400/[0.03] transition">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-zinc-500">
              <span>{n.source}</span>
              <span>{ago(n.published_at)}</span>
            </div>
            <div className="mt-2 text-white font-medium leading-snug group-hover:text-cyan-200 transition line-clamp-2">
              {n.title}
            </div>
            {n.summary && <div className="mt-2 text-sm text-zinc-400 line-clamp-2">{n.summary}</div>}
            {n.project_name && (
              <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-zinc-500">
                <span className="w-1 h-1 rounded-full bg-cyan-400" /> {n.project_name}
              </div>
            )}
          </a>
        ))}
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// API
// ─────────────────────────────────────────────────────────────────
function APISection() {
  const { t } = useLang()
  const endpoints = [
    'GET /v1/airdrops',
    'GET /v1/airdrops/:id/score',
    'GET /v1/wallets/:address/eligibility',
    'GET /v1/wallets/:address/sybil',
    'GET /v1/snapshots/upcoming',
    'GET /v1/tge/forecast',
    'GET /v1/social/mindshare',
    'GET /v1/whales/activity',
  ]
  return (
    <Section id="api" eyebrow={t('api.eyebrow')} title={t('api.title')} sub={t('api.sub')}>
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
        <div className="rounded-2xl border border-white/10 bg-black/60 overflow-hidden font-mono text-sm">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-white/5 bg-white/[0.02]">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 text-[11px] uppercase tracking-[0.2em] text-zinc-500">terminal</span>
          </div>
          <div className="p-5 space-y-2">
            <div className="text-zinc-500">{t('api.curl')}</div>
            <div className="text-zinc-300">$ curl <span className="text-cyan-300">https://api.airdrop.empire/v1/airdrops</span></div>
            <div className="text-zinc-500 pl-2">↳ HTTP 200 · 87ms · 1 credit</div>
            <pre className="mt-2 p-4 rounded-md bg-white/[0.03] border border-white/5 text-[12px] text-zinc-300 overflow-x-auto leading-relaxed">{`{
  "items": [
    {
      "project": "Phantom",
      "phase": "Live",
      "potential_score": 87,
      "funding_tier": "Tier 1",
      "snapshot_probability": 0.72,
      "open_tasks": 3
    }
  ],
  "meta": { "credits_used": 1, "cached": false }
}`}</pre>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="text-[11px] uppercase tracking-[0.3em] text-cyan-300 mb-4">{t('api.endpoints')}</div>
          <ul className="space-y-2 font-mono text-[13px]">
            {endpoints.map((e) => (
              <li key={e} className="flex items-center justify-between rounded-md px-3 py-2 bg-black/40 border border-white/5 text-zinc-300 hover:border-cyan-400/30 hover:text-white transition">
                <span>{e}</span>
                <Lock className="w-3 h-3 text-zinc-600" />
              </li>
            ))}
          </ul>
          <button className="mt-5 inline-flex items-center gap-2 h-10 px-4 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-medium hover:from-cyan-300 hover:to-blue-400">
            <Terminal className="w-4 h-4" /> {t('api.requestAccess')}
          </button>
        </div>
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// B2B Grid
// ─────────────────────────────────────────────────────────────────
function B2BGrid() {
  const { t } = useLang()
  const cards = [
    { icon: Rocket,    eye: t('b2b.proj.eye'), tt: t('b2b.proj.t'), dd: t('b2b.proj.d'), cta: t('b2b.proj.cta') },
    { icon: BarChart3, eye: t('b2b.proj.eye'), tt: t('b2b.ent.t'),  dd: t('b2b.ent.d'),  cta: t('b2b.ent.cta')  },
    { icon: Flame,     eye: t('b2b.spo.eye'), tt: t('b2b.spo.t'),  dd: t('b2b.spo.d'),  cta: t('b2b.spo.cta')  },
    { icon: Users,     eye: t('b2b.cre.eye'), tt: t('b2b.cre.t'),  dd: t('b2b.cre.d'),  cta: t('b2b.cre.cta')  },
    { icon: Send,      eye: t('b2b.kol.eye'), tt: t('b2b.kol.t'),  dd: t('b2b.kol.d'),  cta: t('b2b.kol.cta')  },
    { icon: Globe,     eye: t('b2b.glo.eye'), tt: t('b2b.glo.t'),  dd: t('b2b.glo.d'),  cta: t('b2b.glo.cta')  },
  ]
  return (
    <Section id="ecosystem" eyebrow={t('b2b.eyebrow')} title={t('b2b.title')} sub={t('b2b.sub')}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c, i) => (
          <div key={i} className="group relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.03] to-transparent p-6 hover:border-cyan-400/30 hover:from-cyan-400/[0.05] transition overflow-hidden">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition pointer-events-none">
              <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-cyan-400/10 blur-3xl" />
            </div>
            <c.icon className="w-5 h-5 text-cyan-300" />
            <div className="mt-4 text-[11px] uppercase tracking-[0.2em] text-zinc-500">{c.eye}</div>
            <div className="mt-1 text-xl text-white font-semibold">{c.tt}</div>
            <div className="mt-2 text-sm text-zinc-400">{c.dd}</div>
            <div className="mt-5 inline-flex items-center gap-1 text-sm text-cyan-300 group-hover:text-cyan-200">
              {c.cta} <ChevronRight className="w-4 h-4" />
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Pricing
// ─────────────────────────────────────────────────────────────────
function Pricing() {
  const { t } = useLang()
  const tiers = [
    { name: t('pr.free.t'), price: '$0',   tag: t('pr.free.tag'), perMo: false, cta: t('pr.free.cta'), highlight: false,
      f: [t('pr.free.f1'), t('pr.free.f2'), t('pr.free.f3'), t('pr.free.f4')] },
    { name: t('pr.pro.t'),  price: '$29',  tag: t('pr.pro.tag'),  perMo: true,  cta: t('pr.pro.cta'),  highlight: true,
      f: [t('pr.pro.f1'),  t('pr.pro.f2'),  t('pr.pro.f3'),  t('pr.pro.f4'), t('pr.pro.f5')] },
    { name: t('pr.vip.t'),  price: '$299', tag: t('pr.vip.tag'),  perMo: true,  cta: t('pr.vip.cta'),  highlight: false,
      f: [t('pr.vip.f1'),  t('pr.vip.f2'),  t('pr.vip.f3'),  t('pr.vip.f4'), t('pr.vip.f5')] },
    { name: t('pr.ent.t'),  price: t('pr.ent.price'), tag: t('pr.ent.tag'), perMo: false, cta: t('pr.ent.cta'), highlight: false,
      f: [t('pr.ent.f1'),  t('pr.ent.f2'),  t('pr.ent.f3'),  t('pr.ent.f4'), t('pr.ent.f5')] },
  ]
  return (
    <Section id="pricing" eyebrow={t('pr.eyebrow')} title={t('pr.title')} sub={t('pr.sub')}>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tiers.map((p) => (
          <div key={p.name}
            className={`relative rounded-2xl border p-6 ${p.highlight
              ? 'border-cyan-400/40 bg-gradient-to-br from-cyan-400/[0.08] to-blue-500/[0.04] shadow-[0_0_60px_rgba(56,189,248,0.15)]'
              : 'border-white/10 bg-white/[0.02]'}`}>
            {p.highlight && (
              <div className="absolute -top-2.5 left-6 px-2 h-5 inline-flex items-center rounded-full bg-cyan-400 text-black text-[10px] font-semibold uppercase tracking-wider">
                {t('pr.popular')}
              </div>
            )}
            <div className="text-sm text-zinc-400">{p.name}</div>
            <div className="mt-2 text-3xl font-semibold text-white">
              {p.price}{p.perMo && <span className="text-sm text-zinc-500">{t('pr.perMo')}</span>}
            </div>
            <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mt-1">{p.tag}</div>
            <ul className="mt-5 space-y-2 text-sm text-zinc-300">
              {p.f.map((f, i) => (
                <li key={i} className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button className={`mt-6 w-full h-10 rounded-md font-medium ${p.highlight
              ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400'
              : 'border border-white/15 text-white hover:bg-white/5'}`}>
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </Section>
  )
}

// ─────────────────────────────────────────────────────────────────
// Newsletter + Footer
// ─────────────────────────────────────────────────────────────────
function Newsletter() {
  const { t } = useLang()
  return (
    <section className="px-6 md:px-10 lg:px-16 py-20">
      <div className="max-w-[1400px] mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.08] via-blue-500/[0.04] to-fuchsia-500/[0.06] p-10 md:p-14 relative overflow-hidden">
        <div className="absolute -top-32 -right-20 w-[480px] h-[480px] rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-[360px] h-[360px] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-cyan-300/90">
            <Bell className="w-3 h-3" /> {t('nl.eyebrow')}
          </div>
          <h3 className="mt-4 text-3xl md:text-4xl font-semibold text-white tracking-tight">{t('nl.title')}</h3>
          <p className="mt-3 text-zinc-300">{t('nl.sub')}</p>
          <form className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder={t('nl.ph')}
              className="flex-1 h-12 px-4 rounded-md bg-black/60 border border-white/10 text-white placeholder:text-zinc-500 outline-none focus:border-cyan-400/40" />
            <button className="h-12 px-5 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-medium hover:from-cyan-300 hover:to-blue-400 inline-flex items-center justify-center gap-2">
              {t('nl.cta')} <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
          <div className="mt-3 text-[11px] text-zinc-500">{t('nl.fine')}</div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  const cols = [
    { title: t('ft.col.product'),   keys: ['ft.product.1','ft.product.2','ft.product.3','ft.product.4','ft.product.5'] },
    { title: t('ft.col.business'),  keys: ['ft.business.1','ft.business.2','ft.business.3','ft.business.4','ft.business.5'] },
    { title: t('ft.col.data'),      keys: ['ft.data.1','ft.data.2','ft.data.3','ft.data.4','ft.data.5'] },
    { title: t('ft.col.company'),   keys: ['ft.company.1','ft.company.2','ft.company.3','ft.company.4','ft.company.5'] },
    { title: t('ft.col.resources'), keys: ['ft.res.1','ft.res.2','ft.res.3','ft.res.4','ft.res.5'] },
  ]
  return (
    <footer className="border-t border-white/5 bg-black/60 px-6 md:px-10 lg:px-16 py-14">
      <div className="max-w-[1400px] mx-auto grid lg:grid-cols-[1.4fr_repeat(5,1fr)] gap-8">
        <div>
          <div className="flex items-center gap-3">
            <BrandLogo className="w-9 h-9 object-contain drop-shadow-[0_0_18px_rgba(56,189,248,0.4)]" />
            <div
              className="text-white tracking-[0.18em] text-[17px] pl-[0.18em]"
              style={{ fontFamily: '"ZCOOL XiaoWei", "Noto Serif SC", serif', fontWeight: 400 }}
            >
              数字部落
            </div>
          </div>
          <div className="mt-4 text-sm text-zinc-400 max-w-xs">{t('ft.tagline')}</div>
          <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-zinc-500">
            <Zap className="w-3 h-3 text-cyan-300" /> {t('ft.poweredBy')}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500">{c.title}</div>
            <ul className="mt-3 space-y-2 text-sm text-zinc-300">
              {c.keys.map((k) => (
                <li key={k} className="hover:text-white cursor-pointer">{t(k as any)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="max-w-[1400px] mx-auto mt-10 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4 text-[11px] text-zinc-500">
        <div>{t('ft.rights', { y: new Date().getFullYear() })}</div>
        <div className="flex items-center gap-4">
          <span>{t('ft.terms')}</span><span>{t('ft.privacy')}</span><span>{t('ft.disc')}</span>
        </div>
      </div>
    </footer>
  )
}

// ─────────────────────────────────────────────────────────────────
// Root
// ─────────────────────────────────────────────────────────────────
function AppShell() {
  const { view } = useRouter()
  if (view.kind === 'detail') {
    return (
      <div className="min-h-screen bg-black text-white selection:bg-cyan-400/30">
        <Nav />
        <Detail id={view.id} name={view.name} seed={view.seed} />
        <Footer />
        <LaunchTerminal />
      </div>
    )
  }
  return (
    <div className="min-h-screen bg-black text-white selection:bg-cyan-400/30">
      <Nav />
      <Hero />
      <Leaderboard />
      <Discovery />
      <ClaimZone />
      <TGECalendar />
      <ScoreEngine />
      <WalletIntel />
      <IntelHeader />
      <Mindshare />
      <VCHub />
      <NewsWire />
      <APISection />
      <B2BGrid />
      <Pricing />
      <Newsletter />
      <Footer />
      <LaunchTerminal />
    </div>
  )
}

export default function App() {
  return (
    <LangProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </LangProvider>
  )
}
