import { createApp } from './app.js'
import { loadTimeline } from './lib/timelineStore.js'

const port = Number(process.env.PORT) || 4000

try {
  const { entries } = loadTimeline()
  console.log(`Loaded ${entries.length} timeline entries`)
} catch (error) {
  console.error(`Timeline data failed to load: ${error.message}`)
  process.exit(1)
}

createApp().listen(port, () => {
  console.log(`API listening on http://localhost:${port}`)
})
