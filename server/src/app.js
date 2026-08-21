import express from 'express'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createTimelineRouter } from './routes/timeline.js'

const here = dirname(fileURLToPath(import.meta.url))
const clientBuild = join(here, '..', '..', 'client', 'dist')

export function createApp() {
  const app = express()

  app.use(express.json())
  app.use('/api', createTimelineRouter())

  app.use('/api', (req, res) => {
    res.status(404).json({ error: `No API route for ${req.method} ${req.originalUrl}` })
  })

  // In production the same server hands out the built client.
  if (existsSync(clientBuild)) {
    app.use(express.static(clientBuild))
    app.get('*', (req, res) => {
      res.sendFile(join(clientBuild, 'index.html'))
    })
  }

  app.use((error, req, res, next) => {
    console.error(error)
    res.status(500).json({ error: 'Something went wrong serving the timeline' })
  })

  return app
}
