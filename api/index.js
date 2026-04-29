// Vercel Serverless Function — proxies all /api/* requests to the backend Express app
const { createServer } = require('@surf-ai/sdk/server')

let app = null

function getApp() {
  if (!app) {
    // createServer() returns an object with an Express app inside
    const server = createServer()
    app = server.app || server
  }
  return app
}

module.exports = (req, res) => {
  // Strip the /api prefix so the backend router sees clean paths
  req.url = req.url.replace(/^\/api/, '') || '/'
  return getApp()(req, res)
}
