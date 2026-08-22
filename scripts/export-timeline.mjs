/*
 * Emits the exact payload GET /api/timeline returns, as a static file inside
 * the client build. On a static host the CDN can then answer that request
 * directly, with no server involved -- but the data still comes from
 * timelineStore, so validation and sort order stay identical to the API.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadTimeline } from '../server/src/lib/timelineStore.js'

const here = dirname(fileURLToPath(import.meta.url))
const outDir = join(here, '..', 'client', 'dist')
const outFile = join(outDir, 'timeline.json')

const timeline = loadTimeline()

mkdirSync(outDir, { recursive: true })
writeFileSync(outFile, JSON.stringify(timeline))

console.log(`Exported ${timeline.entries.length} entries to client/dist/timeline.json`)
