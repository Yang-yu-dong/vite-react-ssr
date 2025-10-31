import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import express from 'express'
import { createServer as createViteServer } from 'vite'

async function createServer() {
  
  const app = express()
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom'
  })
  app.use(vite.middlewares)

  app.use('*all', async (req, res, next) => {
    const url = req.originalUrl
    try {
      const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')
      const stream = await render(req)
      res.status(200).set({ 'Content-Type': 'text/html' })
      stream.pipe(res)
    } catch (e) {
      vite.ssrFixStacktrace(e)
      next(e)
    }
  })

  app.listen(5173)
  console.log('http://localhost:5173')
}

createServer()
