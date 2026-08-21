import { Router } from 'express'
import { loadTimeline } from '../lib/timelineStore.js'

export function createTimelineRouter() {
  const router = Router()

  router.get('/timeline', (req, res) => {
    // Re-read on every request so editing timeline.json shows up on refresh.
    res.json(loadTimeline())
  })

  router.get('/health', (req, res) => {
    res.json({ status: 'ok' })
  })

  return router
}
