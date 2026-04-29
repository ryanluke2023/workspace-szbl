const { Router } = require('express')
const { dataApi } = require('@surf-ai/sdk/server')

const router = Router()

// ──────────────────────────────────────────────────────────────────────
// Potential Score Engine
// Composite score (0–100) blending funding, social capital, task density,
// lifecycle stage, and recency. This is the platform's core moat — a
// single number telling users "is this worth your time?".
// ──────────────────────────────────────────────────────────────────────
const STATUS_WEIGHT = {
  POTENTIAL: 1.0,        // speculated, earliest = highest upside
  CONFIRMED: 0.92,       // announced, tasks open
  SNAPSHOT: 0.55,        // snapshot taken, can no longer farm
  VERIFICATION: 0.45,
  REWARD_AVAILABLE: 0.35,
  DISTRIBUTED: 0.10,
}

const PHASE_LABEL = {
  POTENTIAL: 'Live',
  CONFIRMED: 'Live',
  SNAPSHOT: 'Snapshot',
  VERIFICATION: 'Claimable',
  REWARD_AVAILABLE: 'Claimable',
  DISTRIBUTED: 'Distributed',
}

function computePotential(item) {
  // Funding (log scale, $1M → 0.4, $100M → 0.8, $1B+ → 1.0)
  const raise = item.total_raise || 0
  const fundingScore = raise > 0 ? Math.min(1, Math.log10(raise + 1) / 10) : 0

  // Social X score (0..50000 typical → normalize)
  const xs = item.xscore || 0
  const xScore = Math.min(1, xs / 25000)

  // Followers (log scale)
  const fc = item.followers_count || 0
  const followerScore = fc > 0 ? Math.min(1, Math.log10(fc + 1) / 7) : 0

  // Task density (more open tasks = more farmable surface)
  const open = item.task_summary?.open || 0
  const total = item.task_summary?.total || 0
  const taskDensity = Math.min(1, open / 8) * 0.7 + Math.min(1, total / 12) * 0.3

  // Lifecycle weight
  const stageWeight = STATUS_WEIGHT[item.status] ?? 0.3

  // Composite (weighted)
  const raw =
    fundingScore * 0.30 +
    xScore * 0.22 +
    followerScore * 0.10 +
    taskDensity * 0.18 +
    stageWeight * 0.20

  return Math.round(Math.max(0, Math.min(1, raw)) * 100)
}

function tierFromRaise(raise) {
  if (!raise || raise <= 0) return null
  if (raise >= 100_000_000) return 'Tier 1'
  if (raise >= 25_000_000) return 'Tier 2'
  if (raise >= 5_000_000) return 'Tier 3'
  return 'Tier 4'
}

function snapshotProbability(item) {
  // Heuristic: closer to confirmed + active tasks = higher prob
  const stageProb = {
    POTENTIAL: 0.42,
    CONFIRMED: 0.78,
    SNAPSHOT: 0.95,
    VERIFICATION: 0.99,
    REWARD_AVAILABLE: 1,
    DISTRIBUTED: 1,
  }[item.status] ?? 0.3
  const taskBoost = Math.min(0.15, ((item.task_summary?.open || 0) / 10) * 0.15)
  return Math.min(1, stageProb + taskBoost)
}

function enrich(item) {
  const score = computePotential(item)
  return {
    project_id: item.project_id,
    project_name: item.project_name,
    coin_symbol: item.coin_symbol,
    logo_url: item.logo_url,
    status: item.status,
    phase_label: PHASE_LABEL[item.status] || item.status,
    reward_type: item.reward_type,
    reward_date: item.reward_date,
    last_status_update: item.last_status_update,
    total_raise: item.total_raise,
    funding_tier: tierFromRaise(item.total_raise),
    xscore: item.xscore,
    followers_count: item.followers_count,
    task_summary: item.task_summary,
    tasks: item.tasks,
    potential_score: score,
    snapshot_probability: snapshotProbability(item),
  }
}

// ──────────────────────────────────────────────────────────────────────
// Universal Pool
// The upstream API caps each query at 100 rows, but different sort orders
// surface different subsets of the project universe. By running several
// orthogonal queries in parallel and de-duplicating by project_id we lift
// the visible pool from ~100 to ~260+ unique projects.
// In-memory cache (60s TTL) keeps API usage bounded.
// ──────────────────────────────────────────────────────────────────────
let POOL_CACHE = { at: 0, items: [], total: 0 }
const POOL_TTL_MS = 60_000

async function fetchUniversalPool() {
  const now = Date.now()
  if (now - POOL_CACHE.at < POOL_TTL_MS && POOL_CACHE.items.length) {
    return POOL_CACHE
  }

  const QUERIES = [
    // Big-funding-first across the entire lifecycle (anchor)
    { limit: 100, include_tasks: true, phase: 'active,claimable,completed', sort_by: 'total_raise', order: 'desc' },
    // Long-tail: small / unfunded that the desc sort hides
    { limit: 100, include_tasks: true, phase: 'active,claimable,completed', sort_by: 'total_raise', order: 'asc'  },
    // Highest social momentum
    { limit: 100, include_tasks: true, phase: 'active,claimable,completed', sort_by: 'xscore',      order: 'desc' },
    // Most recently updated (catches just-launched projects)
    { limit: 100, include_tasks: true, phase: 'active,claimable,completed', sort_by: 'last_status_update', order: 'desc' },
    // Active with open tasks — actionable farms
    { limit: 100, include_tasks: true, phase: 'active', has_open: true,     sort_by: 'xscore',      order: 'desc' },
    // Pure phase pulls (covers totals + any phase-only items)
    { limit: 100, include_tasks: true, phase: 'claimable',  sort_by: 'total_raise', order: 'desc' },
    { limit: 100, include_tasks: true, phase: 'completed',  sort_by: 'total_raise', order: 'desc' },
  ]

  const results = await Promise.allSettled(QUERIES.map((q) => dataApi.search.airdrop(q)))

  const seen = new Map()
  for (const r of results) {
    if (r.status !== 'fulfilled') continue
    for (const it of (r.value.data || [])) {
      if (!it?.project_id) continue
      // Keep the first occurrence (queries are ordered by importance)
      if (!seen.has(it.project_id)) seen.set(it.project_id, it)
    }
  }

  const items = Array.from(seen.values())
  POOL_CACHE = { at: now, items, total: items.length }
  return POOL_CACHE
}

// GET /api/airdrops?phase=&reward_type=&task_type=&q=&sort=&limit=
router.get('/', async (req, res) => {
  try {
    const pool = await fetchUniversalPool()
    let items = pool.items.map(enrich)

    // Filters
    if (req.query.phase) {
      const allowed = new Set(req.query.phase.split(',').map((s) => s.trim().toLowerCase()))
      const PHASE_OF = {
        POTENTIAL: 'active', CONFIRMED: 'active',
        SNAPSHOT: 'active', VERIFICATION: 'claimable',
        REWARD_AVAILABLE: 'claimable', DISTRIBUTED: 'completed',
      }
      items = items.filter((x) => allowed.has(PHASE_OF[x.status]))
    }
    if (req.query.reward_type) {
      const allowed = new Set(req.query.reward_type.split(',').map((s) => s.trim().toUpperCase()))
      items = items.filter((x) => x.reward_type && allowed.has(x.reward_type))
    }
    if (req.query.has_open === 'true') {
      items = items.filter((x) => (x.task_summary?.open || 0) > 0)
    }
    if (req.query.q) {
      const needle = String(req.query.q).toLowerCase()
      items = items.filter((x) =>
        (x.project_name || '').toLowerCase().includes(needle) ||
        (x.coin_symbol || '').toLowerCase().includes(needle))
    }

    // Sort
    const sortBy = req.query.sort_by || 'potential_score'
    const order = req.query.order === 'asc' ? 1 : -1
    const sorters = {
      potential_score:    (a, b) => order * ((b.potential_score || 0) - (a.potential_score || 0)),
      total_raise:        (a, b) => order * ((b.total_raise || 0) - (a.total_raise || 0)),
      xscore:             (a, b) => order * ((b.xscore || 0) - (a.xscore || 0)),
      last_status_update: (a, b) => order * ((b.last_status_update || 0) - (a.last_status_update || 0)),
      followers_count:    (a, b) => order * ((b.followers_count || 0) - (a.followers_count || 0)),
    }
    items.sort(sorters[sortBy] || sorters.potential_score)

    // Paginate
    const total = items.length
    const offset = parseInt(req.query.offset) || 0
    const limit  = Math.min(parseInt(req.query.limit) || 48, 300)
    const paged  = items.slice(offset, offset + limit)

    res.json({ items: paged, meta: { total, pool_size: pool.total, limit, offset } })
  } catch (err) {
    console.error('airdrops error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/leaderboard — top potential plays right now
router.get('/leaderboard', async (req, res) => {
  try {
    const pool = await fetchUniversalPool()
    const items = pool.items
      .map(enrich)
      .sort((a, b) => b.potential_score - a.potential_score)
      .slice(0, parseInt(req.query.limit) || 24)
    res.json({ items, meta: { total: pool.total } })
  } catch (err) {
    console.error('leaderboard error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/claimable — ready to claim now
router.get('/claimable', async (req, res) => {
  try {
    // Use total_raise sort: yields the full claimable pool (some entries
    // miss last_status_update and get filtered when sorting by recency).
    const data = await dataApi.search.airdrop({
      limit: 100,
      include_tasks: true,
      phase: 'claimable',
      sort_by: 'total_raise',
      order: 'desc',
    })
    const items = (data.data || [])
      .map(enrich)
      .sort((a, b) => (b.last_status_update || 0) - (a.last_status_update || 0))
    res.json({ items, meta: { total: data.meta?.total } })
  } catch (err) {
    console.error('claimable error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/snapshot-radar — high-prob upcoming snapshots
router.get('/snapshot-radar', async (req, res) => {
  try {
    const pool = await fetchUniversalPool()
    // Only ACTIVE projects can have an upcoming snapshot — claimable / completed
    // are already past it, so filter them out before computing probability.
    const ACTIVE_STATUS = new Set(['POTENTIAL', 'CONFIRMED', 'SNAPSHOT'])
    const items = pool.items
      .filter((x) => ACTIVE_STATUS.has(x.status))
      .map(enrich)
      .filter((x) => x.snapshot_probability >= 0.6)
      .sort((a, b) => {
        if (b.snapshot_probability !== a.snapshot_probability)
          return b.snapshot_probability - a.snapshot_probability
        return (b.total_raise || 0) - (a.total_raise || 0)
      })
      .slice(0, parseInt(req.query.limit) || 40)
    res.json({ items, meta: { total: items.length } })
  } catch (err) {
    console.error('snapshot-radar error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/stats — aggregate header metrics for hero / KPI strip
router.get('/stats', async (req, res) => {
  try {
    const pool = await fetchUniversalPool()
    const PHASE_OF = {
      POTENTIAL: 'active', CONFIRMED: 'active', SNAPSHOT: 'active',
      VERIFICATION: 'claimable', REWARD_AVAILABLE: 'claimable', DISTRIBUTED: 'completed',
    }
    let active = 0, claimable = 0, completed = 0
    let sumRaise = 0, tier1 = 0, totalOpenTasks = 0
    for (const x of pool.items) {
      const phase = PHASE_OF[x.status]
      if (phase === 'active') active++
      else if (phase === 'claimable') claimable++
      else if (phase === 'completed') completed++
      sumRaise += x.total_raise || 0
      if ((x.total_raise || 0) >= 100_000_000) tier1++
      totalOpenTasks += x.task_summary?.open || 0
    }

    res.json({
      active_count: active,
      claimable_count: claimable,
      completed_count: completed,
      tracked_total: pool.total,
      tracked_funding: sumRaise,
      tier1_count: tier1,
      open_tasks: totalOpenTasks,
    })
  } catch (err) {
    console.error('stats error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/calendar?days=30
// Forward-looking event feed combining:
//  • task deadlines (tasks.close_date > now)         → "TASK_DEADLINE"
//  • newly claimable airdrops                        → "CLAIM_OPEN"
//  • announced reward dates (TGE)                    → "TGE"
// Each event carries the project context for one-click navigation.
router.get('/calendar', async (req, res) => {
  try {
    const pool = await fetchUniversalPool()
    const horizonDays = Math.min(parseInt(req.query.days) || 45, 120)
    const now = Math.floor(Date.now() / 1000)
    const horizon = now + horizonDays * 86400

    const events = []

    for (const it of pool.items) {
      const proj = {
        project_id: it.project_id,
        project_name: it.project_name,
        coin_symbol: it.coin_symbol,
        logo_url: it.logo_url,
        funding_tier: tierFromRaise(it.total_raise),
        total_raise: it.total_raise,
        status: it.status,
      }

      // 1) Task deadlines (high-signal, time-bound)
      for (const tk of it.tasks || []) {
        if (!tk.close_date || tk.close_date <= now || tk.close_date > horizon) continue
        if (tk.status === 'CLOSED') continue
        events.push({
          kind: 'TASK_DEADLINE',
          ts: tk.close_date,
          title: tk.title,
          task_type: tk.type,
          external_link: tk.external_link,
          time_minutes: tk.time_minutes,
          project: proj,
        })
      }

      // 2) Claim window opening (claimable phase, recent status update)
      if ((it.status === 'VERIFICATION' || it.status === 'REWARD_AVAILABLE') &&
          it.last_status_update && it.last_status_update >= now - 14 * 86400) {
        events.push({
          kind: 'CLAIM_OPEN',
          ts: it.last_status_update,
          title: it.project_name,
          project: proj,
        })
      }

      // 3) Explicit reward / TGE date
      if (it.reward_date && it.reward_date > now && it.reward_date <= horizon) {
        events.push({
          kind: 'TGE',
          ts: it.reward_date,
          title: it.project_name,
          project: proj,
        })
      }
    }

    events.sort((a, b) => a.ts - b.ts)

    // Group into day buckets for grid rendering
    const buckets = {}
    for (const ev of events) {
      const d = new Date(ev.ts * 1000)
      const key = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`
      ;(buckets[key] ||= []).push(ev)
    }

    res.json({
      events: events.slice(0, 200),
      buckets,
      counts: {
        total: events.length,
        task_deadline: events.filter((e) => e.kind === 'TASK_DEADLINE').length,
        claim_open:    events.filter((e) => e.kind === 'CLAIM_OPEN').length,
        tge:           events.filter((e) => e.kind === 'TGE').length,
      },
    })
  } catch (err) {
    console.error('calendar error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/score-breakdown?id=<projectId>
// Returns the potential-score components for transparency / explainer panel.
router.get('/score-breakdown', async (req, res) => {
  try {
    const id = req.query.id
    const pool = await fetchUniversalPool()
    const item = id ? pool.items.find((x) => x.project_id === id) : pool.items[0]
    if (!item) return res.status(404).json({ error: 'not_found' })

    const raise = item.total_raise || 0
    const xs = item.xscore || 0
    const fc = item.followers_count || 0
    const open = item.task_summary?.open || 0
    const total = item.task_summary?.total || 0

    const fundingScore   = raise > 0 ? Math.min(1, Math.log10(raise + 1) / 10) : 0
    const xScore         = Math.min(1, xs / 25000)
    const followerScore  = fc > 0 ? Math.min(1, Math.log10(fc + 1) / 7) : 0
    const taskDensity    = Math.min(1, open / 8) * 0.7 + Math.min(1, total / 12) * 0.3
    const stageWeight    = STATUS_WEIGHT[item.status] ?? 0.3

    const components = [
      { key: 'funding',  weight: 0.30, raw: fundingScore,  contribution: fundingScore * 0.30,
        detail: `$${(raise / 1e6).toFixed(1)}M raised` },
      { key: 'social',   weight: 0.22, raw: xScore,        contribution: xScore * 0.22,
        detail: `xScore ${xs.toLocaleString()}` },
      { key: 'audience', weight: 0.10, raw: followerScore, contribution: followerScore * 0.10,
        detail: `${fc.toLocaleString()} followers` },
      { key: 'tasks',    weight: 0.18, raw: taskDensity,   contribution: taskDensity * 0.18,
        detail: `${open}/${total} open tasks` },
      { key: 'stage',    weight: 0.20, raw: stageWeight,   contribution: stageWeight * 0.20,
        detail: item.status },
    ]

    res.json({
      project: {
        project_id: item.project_id,
        project_name: item.project_name,
        coin_symbol: item.coin_symbol,
        logo_url: item.logo_url,
        status: item.status,
      },
      score: computePotential(item),
      components,
    })
  } catch (err) {
    console.error('score-breakdown error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/airdrops/detail?id=<projectId>&q=<projectName>
router.get('/detail', async (req, res) => {
  try {
    const id = req.query.id
    const q = req.query.q
    if (!id && !q) return res.status(400).json({ error: 'id or q required' })

    const allFields = 'overview,token_info,tokenomics,funding,team,contracts,social,tge_status'
    const projectArgs = id ? { id, fields: allFields } : { q, fields: allFields }

    const now = Math.floor(Date.now() / 1000)
    const monthAgo = now - 60 * 60 * 24 * 30
    const yearAhead = now + 60 * 60 * 24 * 365

    // Fetch in parallel — non-fatal if any single one fails
    const [
      projectRes, airdropRes, mindshareRes, newsRes,
      socialRes, eventsRes, smartFollowersRes, unlockRes,
    ] = await Promise.allSettled([
      dataApi.project.detail(projectArgs),
      q ? dataApi.search.airdrop({
            q, limit: 10, include_tasks: true,
            phase: 'active,claimable,completed',
            sort_by: 'last_status_update', order: 'desc',
          }) : Promise.resolve({ data: [] }),
      q ? dataApi.social.mindshare({
            q, interval: '1d', from: String(monthAgo),
          }) : Promise.resolve({ data: [] }),
      q ? dataApi.news.feed({ project: q, limit: 10, sort_by: 'recency' })
        : Promise.resolve({ data: [] }),
      // Social aggregate: sentiment + follower geography + smart followers (VCs/KOLs/Devs)
      q ? dataApi.social.detail({ q, fields: 'sentiment,follower_geo,smart_followers' })
        : Promise.resolve({ data: null }),
      // Project events timeline
      (id || q) ? dataApi.search.events({
            ...(id ? { id } : { q }), limit: 15,
          }) : Promise.resolve({ data: [] }),
      // Smart-follower history (X-account quality signal)
      q ? dataApi.social.smart_followers_history({ q, limit: 30 })
        : Promise.resolve({ data: [] }),
      // Token unlock schedule (next 12 months)
      (id || q) ? dataApi.token.tokenomics({
            ...(id ? { id } : { q: q }),
            from: String(now), to: String(yearAhead),
          }) : Promise.resolve({ data: [] }),
    ])

    const unwrap = (r) => (r.status === 'fulfilled' ? r.value : null)
    const project = unwrap(projectRes)?.data || null
    const airdropList = unwrap(airdropRes)?.data || []
    const airdrop = airdropList.find((x) => x.project_id === id) || airdropList[0] || null
    const enriched = airdrop ? enrich(airdrop) : null

    const mindshare = unwrap(mindshareRes)?.data || []
    const news = unwrap(newsRes)?.data || []
    const social = unwrap(socialRes)?.data || null
    const events = unwrap(eventsRes)?.data || []
    const smartFollowers = unwrap(smartFollowersRes)?.data || []
    const unlocks = unwrap(unlockRes)?.data || []

    res.json({
      project, airdrop: enriched,
      mindshare, news, social, events,
      smart_followers: smartFollowers,
      unlocks,
    })
  } catch (err) {
    console.error('detail error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
