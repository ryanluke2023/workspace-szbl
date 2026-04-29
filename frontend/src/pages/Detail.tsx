import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import ReactECharts from 'echarts-for-react'
import {
  ArrowLeft, ArrowUpRight, Bookmark, Briefcase, Building2, Calendar,
  CheckCircle2, Clock, Coins, Copy, ExternalLink, Github, Globe,
  Layers, MessageCircle, Newspaper, Radar as RadarIcon,
  Send, Share2, Sparkles, Tag, TrendingUp, Twitter, Users, Wallet, Zap,
} from 'lucide-react'
import { api } from '../lib/api'
import { useLang } from '../i18n/LangProvider'
import { useRouter, type AirdropSeed } from '../router/RouterProvider'

// ─────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────
type Investor = { name: string; logo?: string; type?: string; is_lead?: boolean }
type Round = { round_name: string; amount?: number; valuation?: number; date?: string; investors?: Investor[] }
type TokenInfo = {
  symbol?: string; name?: string; image?: string;
  price_usd?: number; market_cap_usd?: number; fdv?: number;
  volume_24h?: number; high_24h?: number; low_24h?: number;
  all_time_high?: number; all_time_low?: number;
  circulating_supply?: number; total_supply?: number;
  price_change_24h?: number; price_change_7d?: number; price_change_30d?: number;
}
type TeamMember = { name: string; role?: string; image?: string; social_links?: Record<string, string> }
type Contract = { address: string; chain: string; label?: string }
type SocialChannel = { handle?: string; url?: string; followers_count?: number }
type ProjectDetail = {
  overview?: {
    id?: string; name?: string; description?: string; logo_url?: string;
    slug?: string; website?: string; tge_status?: string; token_symbol?: string;
    chains?: string[]; exchanges?: string[]; tags?: string[];
    x_handle?: string; x_followers?: number;
  };
  funding?: { total_raise?: number; rounds?: Round[] };
  team?: { members?: TeamMember[] };
  contracts?: { contracts?: Contract[] };
  social?: { twitter?: SocialChannel; discord?: SocialChannel; telegram?: SocialChannel; github?: SocialChannel };
  token_info?: TokenInfo;
  tge_status?: any;
}
type AirdropDetail = AirdropSeed & {
  tasks?: Array<{
    title: string; type: string; status: string; cost: number;
    time_minutes: number; close_date: number; open_date: number;
    is_exclusive: boolean; external_link?: string; blockchains?: string[];
  }>;
}
type SmartFollower = {
  rank: number; name: string; handle: string; avatar?: string;
  description?: string; followers_count: number; tag: string; score: number;
}
type SocialIntel = {
  twitter_id?: string;
  sentiment?: { score?: number | null; time_range?: string };
  follower_geo?: { total_follower_count?: number; locations?: { location: string; follower_count: number; percentage: number }[] };
  smart_followers?: { count?: number; followers?: SmartFollower[] };
}
type ProjectEvent = { date?: string; title: string; description?: string; type: string; logo_url?: string }
type Unlock = { timestamp: number; unlock_amount: number; allocations?: { name: string; amount: number }[] }

type DetailResp = {
  project: ProjectDetail | null
  airdrop: AirdropDetail | null
  mindshare: { timestamp: number; value: number }[]
  news: { id: string; title: string; summary?: string; source: string; url: string; published_at?: number }[]
  social: SocialIntel | null
  events: ProjectEvent[]
  smart_followers: { date: string; count: number }[]
  unlocks: Unlock[]
}

// ─────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────
const fmtUSD = (n?: number) => {
  if (n === null || n === undefined || !Number.isFinite(n) || n === 0) return '—'
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `$${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`
  if (n >= 1) return `$${n.toFixed(2)}`
  return `$${n.toFixed(4)}`
}
const fmtPrice = (n?: number) => {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—'
  if (n >= 1000) return `$${n.toLocaleString(undefined, { maximumFractionDigits: 0 })}`
  if (n >= 1) return `$${n.toFixed(2)}`
  if (n >= 0.01) return `$${n.toFixed(4)}`
  return `$${n.toFixed(6)}`
}
const fmtNum = (n?: number) => {
  if (n === null || n === undefined || !Number.isFinite(n) || n === 0) return '—'
  if (n >= 1e9) return `${(n / 1e9).toFixed(2)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  return `${Math.round(n)}`
}
const fmtPct = (n?: number) => {
  if (n === null || n === undefined || !Number.isFinite(n)) return '—'
  return `${n > 0 ? '+' : ''}${n.toFixed(2)}%`
}
const fmtDate = (sec?: number) => {
  if (!sec) return '—'
  return new Date(sec * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
const fmtIsoDate = (s?: string) => {
  if (!s) return '—'
  const d = new Date(s)
  if (Number.isNaN(d.getTime())) return s
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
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
  if (s >= 70) return '#34d399'
  if (s >= 50) return '#fbbf24'
  if (s >= 30) return '#38bdf8'
  return '#71717a'
}
const changeColor = (n?: number) => {
  if (n === null || n === undefined) return 'text-zinc-400'
  if (n > 0) return 'text-emerald-300'
  if (n < 0) return 'text-rose-300'
  return 'text-zinc-400'
}
const tagColor = (tag?: string) => {
  switch (tag) {
    case 'VC': return 'border-amber-400/40 bg-amber-400/10 text-amber-200'
    case 'KOL': return 'border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-200'
    case 'Developer': return 'border-emerald-400/40 bg-emerald-400/10 text-emerald-200'
    default: return 'border-white/10 bg-white/[0.04] text-zinc-200'
  }
}

function Logo({ src, name, size = 36, square = false }: { src?: string; name?: string; size?: number; square?: boolean }) {
  if (!src) {
    return (
      <div
        className={`${square ? 'rounded-md' : 'rounded-full'} bg-gradient-to-br from-zinc-700 to-zinc-900 grid place-items-center text-xs font-semibold text-zinc-300 shrink-0`}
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
      className={`${square ? 'rounded-lg' : 'rounded-full'} object-cover ring-1 ring-white/10 shrink-0`}
      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }}
    />
  )
}

function ScoreRing({ score, size = 96, stroke = 6 }: { score: number; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  const dash = (Math.max(0, Math.min(100, score)) / 100) * c
  const color = scoreColor(score)
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeDasharray={`${dash} ${c}`} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-2xl font-semibold tabular-nums" style={{ color }}>{score}</div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Score breakdown bars
// ─────────────────────────────────────────────────────────────────
function ScoreBreakdown({ a }: { a: AirdropSeed }) {
  const { t } = useLang()
  const raise = a.total_raise || 0
  const xs = a.xscore || 0
  const fc = a.followers_count || 0
  const open = a.task_summary?.open || 0
  const total = a.task_summary?.total || 0
  const STAGE_W: Record<string, number> = {
    POTENTIAL: 1.0, CONFIRMED: 0.92, SNAPSHOT: 0.55, VERIFICATION: 0.45,
    REWARD_AVAILABLE: 0.35, DISTRIBUTED: 0.10,
  }
  const fundingScore = raise > 0 ? Math.min(1, Math.log10(raise + 1) / 10) : 0
  const xScore = Math.min(1, xs / 25000)
  const followerScore = fc > 0 ? Math.min(1, Math.log10(fc + 1) / 7) : 0
  const taskDensity = Math.min(1, open / 8) * 0.7 + Math.min(1, total / 12) * 0.3
  const stageW = STAGE_W[a.status || ''] ?? 0.3

  const factors = [
    { k: 'd.factor.fund' as const,      v: fundingScore,   w: 30 },
    { k: 'd.factor.social' as const,    v: xScore,         w: 22 },
    { k: 'd.factor.followers' as const, v: followerScore,  w: 10 },
    { k: 'd.factor.tasks' as const,     v: taskDensity,    w: 18 },
    { k: 'd.factor.stage' as const,     v: stageW,         w: 20 },
  ]

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
      <div className="text-[11px] uppercase tracking-[0.2em] text-cyan-300/80 mb-4 flex items-center gap-2">
        <Sparkles className="w-3 h-3" /> {t('d.scoreBreakdown')}
      </div>
      <div className="space-y-3">
        {factors.map((f) => (
          <div key={f.k}>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-zinc-300">{t(f.k as any)}</span>
              <span className="text-zinc-500 tabular-nums">{Math.round(f.v * 100)}<span className="text-zinc-600"> · {f.w}%</span></span>
            </div>
            <div className="h-1.5 mt-1.5 bg-white/[0.04] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                style={{ width: `${Math.round(f.v * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Mindshare chart
// ─────────────────────────────────────────────────────────────────
function MindshareChart({ data }: { data: { timestamp: number; value: number }[] }) {
  const { t } = useLang()
  const option = useMemo(() => {
    const points = data.map((p) => [p.timestamp * 1000, p.value])
    return {
      backgroundColor: 'transparent',
      grid: { top: 16, right: 16, bottom: 24, left: 48 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10,10,12,0.95)',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        textStyle: { color: '#e4e4e7', fontSize: 12 },
        formatter: (params: any) => {
          const p = Array.isArray(params) ? params[0] : params
          const date = new Date(p.value[0]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          return `<div style="display:flex;align-items:center;gap:8px"><span style="display:inline-block;width:12px;height:2.5px;background:#22d3ee"></span>${date} · ${Number(p.value[1]).toLocaleString()}</div>`
        },
      },
      xAxis: {
        type: 'time',
        axisLine: { lineStyle: { color: 'rgba(255,255,255,0.15)' } },
        axisLabel: { color: '#a1a1aa', fontSize: 10 },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisLabel: { color: '#a1a1aa', fontSize: 10, formatter: (v: number) => v >= 1e6 ? `${(v / 1e6).toFixed(0)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : v },
        splitLine: { lineStyle: { type: 'dashed', color: 'rgba(255,255,255,0.06)' } },
      },
      series: [{
        type: 'line',
        smooth: true,
        showSymbol: false,
        data: points,
        lineStyle: { width: 2, color: '#22d3ee' },
        areaStyle: {
          color: {
            type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(34,211,238,0.25)' },
              { offset: 1, color: 'rgba(34,211,238,0)' },
            ],
          },
        },
      }],
    }
  }, [data])

  if (!data?.length) {
    return <div className="text-sm text-zinc-500 py-8 text-center">{t('d.social.empty')}</div>
  }
  return <ReactECharts option={option} style={{ height: 280 }} opts={{ renderer: 'canvas' }} />
}

// ─────────────────────────────────────────────────────────────────
// Unlock chart (next 12 months)
// ─────────────────────────────────────────────────────────────────
function UnlockChart({ data }: { data: Unlock[] }) {
  const option = useMemo(() => {
    const points = data.map((p) => [p.timestamp * 1000, p.unlock_amount])
    return {
      backgroundColor: 'transparent',
      grid: { top: 8, right: 4, bottom: 18, left: 36 },
      tooltip: {
        trigger: 'axis',
        backgroundColor: 'rgba(10,10,12,0.95)',
        borderColor: 'rgba(255,255,255,0.08)',
        borderWidth: 1,
        textStyle: { color: '#e4e4e7', fontSize: 11 },
        formatter: (params: any) => {
          const p = Array.isArray(params) ? params[0] : params
          const date = new Date(p.value[0]).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
          const v = Number(p.value[1])
          const fv = v >= 1e6 ? `${(v / 1e6).toFixed(2)}M` : v.toLocaleString()
          return `${date} · ${fv}`
        },
      },
      xAxis: {
        type: 'time',
        axisLine: { lineStyle: { color: 'rgba(255,255,255,0.15)' } },
        axisLabel: { color: '#a1a1aa', fontSize: 9 },
        splitLine: { show: false },
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        axisLabel: { color: '#a1a1aa', fontSize: 9, formatter: (v: number) => v >= 1e6 ? `${(v / 1e6).toFixed(0)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : v },
        splitLine: { lineStyle: { type: 'dashed', color: 'rgba(255,255,255,0.06)' } },
      },
      series: [{
        type: 'bar',
        data: points,
        barMaxWidth: 6,
        itemStyle: { color: '#a78bfa', borderRadius: [2, 2, 0, 0] },
      }],
    }
  }, [data])
  return <ReactECharts option={option} style={{ height: 160 }} opts={{ renderer: 'canvas' }} />
}

// ─────────────────────────────────────────────────────────────────
// Sentiment dial
// ─────────────────────────────────────────────────────────────────
function SentimentDial({ score }: { score: number | null | undefined }) {
  const { t } = useLang()
  if (score === null || score === undefined) {
    return <div className="text-xs text-zinc-500 py-3">{t('d.sentiment.empty')}</div>
  }
  // score in [-1, 1] → pct in [0, 100]
  const pct = Math.round(((score + 1) / 2) * 100)
  const color = score > 0.15 ? '#34d399' : score < -0.15 ? '#fb7185' : '#fbbf24'
  const label = score > 0.15 ? t('d.sentiment.bull') : score < -0.15 ? t('d.sentiment.bear') : t('d.sentiment.neutral')
  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="text-zinc-400">{t('d.sentiment')}</span>
        <span className="font-medium tabular-nums" style={{ color }}>
          {score.toFixed(2)} · {label}
        </span>
      </div>
      <div className="relative h-2 mt-2 rounded-full bg-gradient-to-r from-rose-500/30 via-amber-400/30 to-emerald-400/30 overflow-hidden">
        <div className="absolute top-1/2 -translate-y-1/2 w-0.5 h-3 rounded-full bg-white shadow"
          style={{ left: `calc(${pct}% - 1px)` }} />
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────────────────────────
// Detail page
// ─────────────────────────────────────────────────────────────────
export default function Detail({ id, name, seed }: { id: string; name: string; seed?: AirdropSeed }) {
  const { t, lang } = useLang()
  const { goHome } = useRouter()
  const [copied, setCopied] = useState<string | null>(null)

  const { data, isLoading } = useQuery<DetailResp>({
    queryKey: ['detail', id, name],
    queryFn: () => fetch(api(`airdrops/detail?id=${encodeURIComponent(id)}&q=${encodeURIComponent(name)}`)).then((r) => r.json()),
    enabled: !!id,
  })

  const airdrop = data?.airdrop ?? seed ?? null
  const project = data?.project
  const overview = project?.overview
  const funding = project?.funding
  const tokenInfo = project?.token_info
  const team = project?.team?.members ?? []
  const contracts = project?.contracts?.contracts ?? []
  const socialChannels = project?.social ?? {}
  const mindshare = data?.mindshare ?? []
  const news = data?.news ?? []
  const intel = data?.social ?? null
  const events = data?.events ?? []
  const unlocks = data?.unlocks ?? []

  const display = {
    name: overview?.name || airdrop?.project_name || name || '—',
    logo: overview?.logo_url || airdrop?.logo_url,
    symbol: overview?.token_symbol || airdrop?.coin_symbol,
    description: overview?.description,
    website: overview?.website,
    chains: overview?.chains ?? [],
    exchanges: overview?.exchanges ?? [],
    tags: overview?.tags ?? [],
    tge: overview?.tge_status,
    xHandle: overview?.x_handle,
  }

  const tasks = (airdrop?.tasks ?? []).filter(Boolean)
  const openTasks = tasks.filter((t) => t.status === 'OPEN')
  const closedTasks = tasks.filter((t) => t.status !== 'OPEN')
  const score = airdrop?.potential_score ?? 0

  const tgeLabel = (() => {
    if (!display.tge) return null
    const k = `d.tge.${display.tge.toLowerCase()}` as const
    const v = t(k as any)
    return v && v !== k ? v : display.tge
  })()

  const eventTypeLabel = (type: string) => {
    const k = `d.events.type.${type}` as const
    const v = t(k as any)
    return v && v !== k ? v : type
  }

  const onCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
      setTimeout(() => setCopied(null), 1400)
    } catch {}
  }

  const hasMarket = !!(tokenInfo && (tokenInfo.price_usd || tokenInfo.market_cap_usd))
  const smartFollowers = intel?.smart_followers?.followers ?? []
  const sentimentScore = intel?.sentiment?.score ?? null
  const geoLocations = intel?.follower_geo?.locations ?? []

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Top bar */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/70 border-b border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 h-16 flex items-center justify-between">
          <button
            onClick={goHome}
            className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> {t('d.back')}
          </button>
          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white px-3 h-9 rounded-md border border-white/10 hover:border-white/20">
              <Bookmark className="w-3.5 h-3.5" /> {t('d.watchlist')}
            </button>
            <button className="inline-flex items-center gap-1.5 text-sm text-zinc-300 hover:text-white px-3 h-9 rounded-md border border-white/10 hover:border-white/20">
              <Share2 className="w-3.5 h-3.5" /> {t('d.share')}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-12 md:py-16">
          <div className="flex flex-wrap items-start gap-6 md:gap-8">
            <Logo src={display.logo} name={display.name} size={88} square />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {airdrop?.phase_label && (
                  <span className={`text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border ${phaseColor(airdrop.phase_label)}`}>
                    {airdrop.phase_label}
                  </span>
                )}
                {airdrop?.funding_tier && (
                  <span className={`text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border ${tierColor(airdrop.funding_tier)}`}>
                    {airdrop.funding_tier}
                  </span>
                )}
                {tgeLabel && (
                  <span className="text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border border-white/10 text-zinc-300">
                    {tgeLabel}
                  </span>
                )}
                {airdrop?.reward_type && (
                  <span className="text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border border-white/10 text-zinc-300">
                    {airdrop.reward_type}
                  </span>
                )}
                {!!display.chains.length && (
                  <span className="text-[10px] uppercase tracking-wider px-2 h-5 inline-flex items-center rounded border border-white/10 text-zinc-400">
                    {display.chains.slice(0, 2).join(' · ')}
                    {display.chains.length > 2 && ` +${display.chains.length - 2}`}
                  </span>
                )}
              </div>
              <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
                {display.name}
                {display.symbol && (
                  <span className="ml-3 text-2xl text-zinc-500 font-medium">${display.symbol}</span>
                )}
              </h1>
              {display.description && (
                <p className="mt-3 text-zinc-300 max-w-3xl">{display.description}</p>
              )}
              <div className="mt-5 flex flex-wrap gap-3">
                {openTasks[0]?.external_link && (
                  <a
                    href={openTasks[0].external_link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-medium hover:from-cyan-300 hover:to-blue-400 shadow-[0_0_30px_rgba(56,189,248,0.35)]"
                  >
                    <Zap className="w-4 h-4" /> {t('d.tasks.go')}
                  </a>
                )}
                {display.website && (
                  <a
                    href={display.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-white/15 text-white hover:bg-white/5"
                  >
                    <Globe className="w-4 h-4" /> {t('d.openWebsite')} <ExternalLink className="w-3 h-3 text-zinc-500" />
                  </a>
                )}
                {display.xHandle && (
                  <a
                    href={`https://x.com/${display.xHandle}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-md border border-white/15 text-zinc-200 hover:bg-white/5"
                  >
                    <Twitter className="w-4 h-4" /> @{display.xHandle}
                  </a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-6 ml-auto">
              <ScoreRing score={score} size={104} stroke={7} />
            </div>
          </div>

          {/* KPI strip */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-white/10 bg-white/[0.03]">
            {[
              { label: t('d.totalRaise'),   value: fmtUSD(airdrop?.total_raise),                                            icon: TrendingUp },
              { label: t('col.xscore'),     value: fmtNum(airdrop?.xscore),                                                  icon: Sparkles },
              { label: t('d.followers'),    value: fmtNum(airdrop?.followers_count || overview?.x_followers),               icon: Users },
              { label: t('d.snapshotProb'), value: `${Math.round((airdrop?.snapshot_probability ?? 0) * 100)}%`,            icon: RadarIcon },
            ].map((k) => (
              <div key={k.label} className="bg-black/40 px-6 py-4">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-zinc-400">
                  <k.icon className="w-3.5 h-3.5" /> {k.label}
                </div>
                <div className="mt-1.5 text-xl font-semibold text-white tabular-nums">{k.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Body */}
      <main className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-12 grid lg:grid-cols-[1fr_340px] gap-8">
        <div className="space-y-10 min-w-0">
          {/* Token market */}
          {hasMarket && (
            <section id="market">
              <div className="flex items-center gap-2 mb-5">
                <Coins className="w-4 h-4 text-cyan-300" />
                <h2 className="text-xl font-semibold">{t('d.market.title')}</h2>
                {tokenInfo?.symbol && (
                  <span className="text-xs text-zinc-500">${tokenInfo.symbol}</span>
                )}
              </div>
              <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-6">
                <div className="flex flex-wrap items-end gap-x-8 gap-y-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{t('d.market.price')}</div>
                    <div className="mt-1 text-3xl font-semibold tabular-nums">{fmtPrice(tokenInfo?.price_usd)}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {[
                      { label: t('d.market.change.24h'), v: tokenInfo?.price_change_24h },
                      { label: t('d.market.change.7d'),  v: tokenInfo?.price_change_7d },
                      { label: t('d.market.change.30d'), v: tokenInfo?.price_change_30d },
                    ].map((c) => (
                      <span
                        key={c.label}
                        className={`text-xs px-2.5 h-7 inline-flex items-center gap-1 rounded-md border border-white/10 bg-black/40 ${changeColor(c.v)} tabular-nums`}
                      >
                        <span className="text-zinc-500">{c.label}</span> {fmtPct(c.v)}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-px rounded-xl overflow-hidden border border-white/10 bg-white/[0.03]">
                  {[
                    { label: t('d.market.mcap'),   value: fmtUSD(tokenInfo?.market_cap_usd) },
                    { label: t('d.market.fdv'),    value: fmtUSD(tokenInfo?.fdv) },
                    { label: t('d.market.vol24'),  value: fmtUSD(tokenInfo?.volume_24h) },
                    { label: t('d.market.supply'),
                      value: tokenInfo?.circulating_supply
                        ? `${fmtNum(tokenInfo.circulating_supply)} / ${fmtNum(tokenInfo.total_supply)}`
                        : '—' },
                    { label: t('d.market.ath'),    value: fmtPrice(tokenInfo?.all_time_high) },
                    { label: t('d.market.atl'),    value: fmtPrice(tokenInfo?.all_time_low) },
                  ].map((k) => (
                    <div key={k.label} className="bg-black/40 px-5 py-3">
                      <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{k.label}</div>
                      <div className="mt-1 text-sm font-medium tabular-nums">{k.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Tasks */}
          <section id="tasks">
            <div className="flex items-center gap-2 mb-5">
              <CheckCircle2 className="w-4 h-4 text-cyan-300" />
              <h2 className="text-xl font-semibold">{t('d.tasks.title')}</h2>
              <span className="text-xs text-zinc-500">
                {openTasks.length}/{tasks.length}
              </span>
            </div>
            {tasks.length === 0 && !isLoading && (
              <div className="text-sm text-zinc-500 py-6">{t('d.tasks.empty')}</div>
            )}
            <ul className="space-y-3">
              {[...openTasks, ...closedTasks].map((task, i) => {
                const isOpen = task.status === 'OPEN'
                return (
                  <li key={i} className={`rounded-xl border p-4 md:p-5 transition ${isOpen ? 'border-cyan-400/20 bg-cyan-400/[0.04] hover:border-cyan-400/40' : 'border-white/10 bg-white/[0.02]'}`}>
                    <div className="flex flex-wrap items-start gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className={`text-[10px] uppercase tracking-wider px-1.5 h-5 inline-flex items-center rounded border ${isOpen ? 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10' : 'text-zinc-400 border-zinc-600/30 bg-zinc-700/20'}`}>
                            {task.status}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider px-1.5 h-5 inline-flex items-center rounded border border-white/10 text-zinc-300">
                            {task.type}
                          </span>
                          {task.is_exclusive && (
                            <span className="text-[10px] uppercase tracking-wider px-1.5 h-5 inline-flex items-center rounded border border-amber-400/30 bg-amber-400/10 text-amber-200">
                              {t('d.tasks.exclusive')}
                            </span>
                          )}
                          {(task.blockchains ?? []).slice(0, 3).map((c) => (
                            <span key={c} className="text-[10px] uppercase tracking-wider px-1.5 h-5 inline-flex items-center rounded border border-white/10 text-zinc-400">
                              {c}
                            </span>
                          ))}
                        </div>
                        <div className="mt-2 text-white font-medium leading-tight">{task.title}</div>
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-zinc-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Coins className="w-3 h-3 text-zinc-500" />
                            {task.cost > 0 ? `$${task.cost}` : t('d.tasks.free')}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-zinc-500" />
                            {t('d.tasks.minutes', { n: task.time_minutes || 0 })}
                          </span>
                          {task.open_date > 0 && (
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-zinc-500" />
                              {t('d.tasks.opened')} · {fmtDate(task.open_date)}
                            </span>
                          )}
                          {task.close_date > 0 && (
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3 h-3 text-zinc-500" />
                              {t('d.tasks.deadline')} · {fmtDate(task.close_date)}
                            </span>
                          )}
                        </div>
                      </div>
                      {isOpen && task.external_link && (
                        <a
                          href={task.external_link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-white text-black text-sm font-medium hover:bg-zinc-100 shrink-0"
                        >
                          {t('d.tasks.go')} <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </section>

          {/* Funding */}
          <section id="funding">
            <div className="flex items-center gap-2 mb-5">
              <Briefcase className="w-4 h-4 text-cyan-300" />
              <h2 className="text-xl font-semibold">{t('d.funding.title')}</h2>
              {funding?.total_raise && (
                <span className="text-xs text-zinc-500 tabular-nums">{fmtUSD(funding.total_raise)}</span>
              )}
            </div>
            {!funding?.rounds?.length ? (
              <div className="text-sm text-zinc-500 py-6">{t('d.funding.empty')}</div>
            ) : (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden divide-y divide-white/5">
                {(funding.rounds ?? []).map((r, i) => (
                  <div key={i} className="p-5 flex flex-wrap items-start gap-6">
                    <div className="min-w-[140px]">
                      <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500">{r.round_name}</div>
                      <div className="mt-1.5 text-xl font-semibold text-white tabular-nums">{fmtUSD(r.amount)}</div>
                      <div className="mt-0.5 text-xs text-zinc-400">{fmtIsoDate(r.date)}</div>
                      {r.valuation && (
                        <div className="mt-1.5 text-[11px] text-zinc-500">
                          {t('d.funding.valuation')} · <span className="text-zinc-300 tabular-nums">{fmtUSD(r.valuation)}</span>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-2">{t('d.funding.investors')}</div>
                      <div className="flex flex-wrap gap-2">
                        {(r.investors ?? []).map((inv, j) => (
                          <div
                            key={j}
                            className={`inline-flex items-center gap-1.5 pl-1 pr-2.5 h-7 rounded-full border text-xs ${inv.is_lead ? 'border-cyan-400/30 bg-cyan-400/10 text-cyan-100' : 'border-white/10 bg-white/[0.04] text-zinc-200'}`}
                          >
                            {inv.logo ? (
                              <img src={inv.logo} alt="" className="w-5 h-5 rounded-full object-cover ring-1 ring-black" onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none' }} />
                            ) : (
                              <Building2 className="w-3.5 h-3.5 text-zinc-400" />
                            )}
                            <span>{inv.name}</span>
                            {inv.is_lead && <span className="text-[9px] uppercase tracking-wider text-cyan-300/90">{t('d.funding.lead')}</span>}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Mindshare chart */}
          <section id="social">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="w-4 h-4 text-cyan-300" />
              <h2 className="text-xl font-semibold">{t('d.social.title')}</h2>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
              <MindshareChart data={mindshare} />
            </div>
          </section>

          {/* Project timeline */}
          {events.length > 0 && (
            <section id="events">
              <div className="flex items-center gap-2 mb-5">
                <Calendar className="w-4 h-4 text-cyan-300" />
                <h2 className="text-xl font-semibold">{t('d.events.title')}</h2>
                <span className="text-xs text-zinc-500">{events.length}</span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                <ol className="relative border-l border-white/10 ml-2 space-y-5">
                  {events.slice(0, 12).map((e, i) => (
                    <li key={i} className="pl-5 relative">
                      <span className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 rounded-full bg-cyan-400 ring-4 ring-cyan-400/20" />
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] uppercase tracking-wider px-1.5 h-5 inline-flex items-center rounded border border-cyan-400/30 bg-cyan-400/10 text-cyan-200">
                          {eventTypeLabel(e.type)}
                        </span>
                        {e.date && <span className="text-[11px] text-zinc-500 tabular-nums">{fmtIsoDate(e.date)}</span>}
                      </div>
                      <div className="mt-1.5 text-sm text-white leading-snug">{e.title}</div>
                      {e.description && (
                        <div className="mt-1 text-xs text-zinc-400 leading-relaxed line-clamp-2">{e.description}</div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            </section>
          )}

          {/* Team */}
          {team.length > 0 && (
            <section id="team">
              <div className="flex items-center gap-2 mb-5">
                <Users className="w-4 h-4 text-cyan-300" />
                <h2 className="text-xl font-semibold">{t('d.team.title')}</h2>
                <span className="text-xs text-zinc-500">{team.length}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {team.slice(0, 9).map((m, i) => (
                  <div key={i} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 flex items-center gap-3">
                    <Logo src={m.image} name={m.name} size={44} />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm text-white font-medium truncate">{m.name}</div>
                      {m.role && <div className="text-xs text-zinc-400 truncate">{m.role}</div>}
                      {m.social_links && (
                        <div className="mt-1.5 flex items-center gap-2">
                          {Object.entries(m.social_links).slice(0, 3).map(([k, v]) => (
                            <a key={k} href={v} target="_blank" rel="noreferrer" className="text-zinc-500 hover:text-cyan-300">
                              {k.toLowerCase().includes('twitter') || k.toLowerCase().includes('x')
                                ? <Twitter className="w-3.5 h-3.5" />
                                : k.toLowerCase().includes('github')
                                  ? <Github className="w-3.5 h-3.5" />
                                  : <ExternalLink className="w-3.5 h-3.5" />}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Smart followers */}
          {smartFollowers.length > 0 && (
            <section id="smart">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="w-4 h-4 text-cyan-300" />
                <h2 className="text-xl font-semibold">{t('d.smart.title')}</h2>
                <span className="text-xs text-zinc-500">
                  {t('d.smart.count', { n: intel?.smart_followers?.count ?? smartFollowers.length })}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.02] divide-y divide-white/5">
                {smartFollowers.slice(0, 12).map((f) => {
                  const tagKey = `d.smart.tag.${f.tag}` as const
                  const tagLabel = t(tagKey as any) || f.tag
                  return (
                    <a
                      key={f.handle}
                      href={`https://x.com/${f.handle}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.02]"
                    >
                      <span className="text-[10px] tabular-nums text-zinc-500 w-6 text-right">#{f.rank}</span>
                      <Logo src={f.avatar} name={f.name} size={32} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <div className="text-sm text-white truncate">{f.name}</div>
                          <span className={`text-[10px] uppercase tracking-wider px-1.5 h-4 inline-flex items-center rounded border ${tagColor(f.tag)}`}>
                            {tagLabel}
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-500 truncate">
                          @{f.handle} · {fmtNum(f.followers_count)} {t('d.followers')}
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    </a>
                  )
                })}
              </div>
            </section>
          )}

          {/* News */}
          <section id="news">
            <div className="flex items-center gap-2 mb-5">
              <Newspaper className="w-4 h-4 text-cyan-300" />
              <h2 className="text-xl font-semibold">{t('d.news.title')}</h2>
            </div>
            {!news.length ? (
              <div className="text-sm text-zinc-500 py-6">{t('d.news.empty')}</div>
            ) : (
              <div className="grid md:grid-cols-2 gap-3">
                {news.slice(0, 6).map((n) => (
                  <a key={n.id} href={n.url} target="_blank" rel="noreferrer"
                    className="group rounded-xl border border-white/10 bg-white/[0.02] p-4 hover:border-cyan-400/30 hover:bg-cyan-400/[0.03] transition">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                      <span>{n.source}</span>
                      <span>{fmtDate(n.published_at)}</span>
                    </div>
                    <div className="mt-2 text-white font-medium leading-snug group-hover:text-cyan-200 transition line-clamp-2">{n.title}</div>
                    {n.summary && <div className="mt-2 text-sm text-zinc-400 line-clamp-2">{n.summary}</div>}
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-4 lg:sticky lg:top-24 self-start max-h-[calc(100vh-7rem)] overflow-y-auto pr-1">
          {airdrop && <ScoreBreakdown a={airdrop} />}

          {/* Social intel: sentiment + geography */}
          {(sentimentScore !== null || geoLocations.length > 0) && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-[11px] uppercase tracking-[0.2em] text-cyan-300/80 mb-3 flex items-center gap-2">
                <RadarIcon className="w-3 h-3" /> {t('d.intel.title')}
              </div>
              <SentimentDial score={sentimentScore} />
              {geoLocations.length > 0 && (
                <div className="mt-5">
                  <div className="text-[10px] uppercase tracking-wider text-zinc-500 mb-2">{t('d.geo.title')}</div>
                  <div className="space-y-1.5">
                    {geoLocations.slice(0, 5).map((g) => (
                      <div key={g.location}>
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-zinc-300 truncate">{g.location}</span>
                          <span className="text-zinc-500 tabular-nums">{g.percentage.toFixed(1)}%</span>
                        </div>
                        <div className="h-1 mt-0.5 bg-white/[0.04] rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-400/70 to-blue-500/70" style={{ width: `${Math.min(100, g.percentage)}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Token unlocks */}
          {unlocks.length > 0 && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-[11px] uppercase tracking-[0.2em] text-cyan-300/80 mb-3 flex items-center gap-2">
                <Coins className="w-3 h-3" /> {t('d.unlock.title')}
              </div>
              <UnlockChart data={unlocks} />
            </div>
          )}

          {/* About */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3 flex items-center gap-2">
              <Layers className="w-3 h-3" /> {t('d.about')}
            </div>
            <dl className="space-y-3 text-sm">
              {!!display.chains.length && (
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-zinc-500">{t('d.chains')}</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {display.chains.slice(0, 8).map((c) => (
                      <span key={c} className="text-[11px] px-2 h-5 inline-flex items-center rounded border border-white/10 text-zinc-200 bg-white/[0.03]">{c}</span>
                    ))}
                  </dd>
                </div>
              )}
              {!!display.exchanges.length && (
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-zinc-500">{t('d.exchanges')}</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {display.exchanges.slice(0, 8).map((c) => (
                      <span key={c} className="text-[11px] px-2 h-5 inline-flex items-center rounded border border-white/10 text-zinc-200 bg-white/[0.03]">{c}</span>
                    ))}
                  </dd>
                </div>
              )}
              {!!display.tags.length && (
                <div>
                  <dt className="text-[10px] uppercase tracking-wider text-zinc-500">{t('d.tags')}</dt>
                  <dd className="mt-1 flex flex-wrap gap-1.5">
                    {display.tags.slice(0, 8).map((c) => (
                      <span key={c} className="text-[11px] px-2 h-5 inline-flex items-center rounded border border-cyan-400/20 text-cyan-200 bg-cyan-400/[0.06]">
                        <Tag className="w-2.5 h-2.5 mr-1" />{c}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
              {!display.chains.length && !display.exchanges.length && !display.tags.length && (
                <div className="text-xs text-zinc-500">—</div>
              )}
            </dl>
          </div>

          {/* Official channels */}
          {(socialChannels.twitter?.url || socialChannels.discord?.url || socialChannels.telegram?.url || socialChannels.github?.url) && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3 flex items-center gap-2">
                <Globe className="w-3 h-3" /> {t('d.channels.title')}
              </div>
              <div className="space-y-2">
                {([
                  ['twitter',  socialChannels.twitter,  Twitter],
                  ['discord',  socialChannels.discord,  MessageCircle],
                  ['telegram', socialChannels.telegram, Send],
                  ['github',   socialChannels.github,   Github],
                ] as const).map(([k, ch, Icon]) => ch?.url && (
                  <a key={k} href={ch.url} target="_blank" rel="noreferrer"
                    className="flex items-center gap-3 text-sm text-zinc-200 hover:text-white px-2 -mx-2 py-1.5 rounded-md hover:bg-white/[0.03]">
                    <Icon className="w-4 h-4 text-zinc-400" />
                    <span className="capitalize">{k}</span>
                    {ch.handle && <span className="text-zinc-500 truncate">@{ch.handle}</span>}
                    {!!ch.followers_count && (
                      <span className="ml-auto text-[11px] text-zinc-500 tabular-nums">{fmtNum(ch.followers_count)}</span>
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Contracts */}
          {contracts.length > 0 && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-[11px] uppercase tracking-[0.2em] text-zinc-500 mb-3 flex items-center gap-2">
                <Layers className="w-3 h-3" /> {t('d.contracts.title')}
              </div>
              <div className="space-y-2">
                {contracts.slice(0, 6).map((c, i) => (
                  <div key={i} className="text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400 capitalize">{c.label || c.chain}</span>
                      <button
                        onClick={() => onCopy(c.address, `${c.chain}-${i}`)}
                        className="inline-flex items-center gap-1 text-[10px] text-zinc-500 hover:text-cyan-300"
                      >
                        <Copy className="w-3 h-3" />
                        {copied === `${c.chain}-${i}` ? '✓' : t('d.contracts.copy')}
                      </button>
                    </div>
                    <div className="mt-0.5 font-mono text-[10.5px] text-zinc-300 truncate">{c.address}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Wallet alpha */}
          <div className="rounded-xl border border-white/10 bg-gradient-to-br from-cyan-500/[0.06] to-blue-500/[0.04] p-5">
            <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-cyan-300/90">
              <Wallet className="w-3 h-3" /> {t('d.alpha.title')}
            </div>
            <div className="mt-3 text-sm text-zinc-200">
              {t('d.alpha.body', { name: display.name })}
            </div>
            <button className="mt-4 w-full h-10 rounded-md bg-white text-black font-medium hover:bg-zinc-100 inline-flex items-center justify-center gap-2">
              <Wallet className="w-4 h-4" /> {t('d.alpha.cta')}
            </button>
          </div>
        </aside>
      </main>

      {isLoading && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full border border-white/10 bg-black/80 backdrop-blur text-xs text-zinc-300">
          {t('d.loading')}
        </div>
      )}
    </div>
  )
}
