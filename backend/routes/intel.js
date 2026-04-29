const { Router } = require('express')
const { dataApi } = require('@surf-ai/sdk/server')

const router = Router()

// GET /api/intel/mindshare?range=24h&limit=10
router.get('/mindshare', async (req, res) => {
  try {
    const data = await dataApi.social.ranking({
      time_range: req.query.range || '24h',
      limit: Math.min(parseInt(req.query.limit) || 10, 100),
    })
    const items = (data.data || []).map((p) => ({
      rank: p.rank,
      project_id: p.project?.id,
      project_name: p.project?.name,
      project_slug: p.project?.slug,
      sentiment: p.sentiment,
      sentiment_score: p.sentiment_score,
      tags: p.tags,
      avatar_url: p.twitter?.avatar_url || p.token?.image,
      handle: p.twitter?.x_handle,
      symbol: p.token?.symbol,
    }))
    res.json({ items })
  } catch (err) {
    console.error('mindshare error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/intel/news?limit=10
router.get('/news', async (req, res) => {
  try {
    const data = await dataApi.news.feed({
      limit: Math.min(parseInt(req.query.limit) || 8, 50),
      sort_by: 'recency',
    })
    const items = (data.data || []).map((n) => ({
      id: n.id,
      title: n.title,
      summary: n.summary,
      source: n.source,
      url: n.url,
      project_name: n.project_name,
      published_at: n.published_at,
    }))
    res.json({ items })
  } catch (err) {
    console.error('news error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

// GET /api/intel/funds — VC tier ranking
router.get('/funds', async (req, res) => {
  try {
    const data = await dataApi.fund.ranking({
      metric: 'portfolio_count',
      limit: Math.min(parseInt(req.query.limit) || 8, 50),
    })
    res.json({ items: data.data || [] })
  } catch (err) {
    console.error('funds error:', err.message)
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
