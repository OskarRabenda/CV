/*
 * Renders the built site to Oskar-Rabenda-CV.pdf using whichever Chromium the
 * machine already has. Serves client/dist itself -- applying the same
 * /api/timeline rewrite vercel.json uses -- so no server needs to be running.
 *
 *   npm run pdf
 */
import { spawn } from 'node:child_process'
import { createServer } from 'node:http'
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const dist = join(root, 'client', 'dist')
const outFile = join(root, 'Oskar-Rabenda-CV.pdf')

if (!existsSync(join(dist, 'index.html'))) {
  console.error('client/dist is missing. Run "npm run build" first.')
  process.exit(1)
}

const BROWSERS = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
]

const browser = BROWSERS.find((path) => existsSync(path))
if (!browser) {
  console.error('No Chrome or Edge found. Install one, or open the site and use Print to PDF.')
  process.exit(1)
}

const config = JSON.parse(readFileSync(join(root, 'vercel.json'), 'utf8'))
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.mp4': 'video/mp4',
}

const server = createServer((req, res) => {
  let pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
  let file = join(dist, normalize(pathname))

  if (!existsSync(file) || statSync(file).isDirectory()) {
    const rewrite = (config.rewrites ?? []).find((r) => r.source === pathname)
    if (rewrite) file = join(dist, normalize(rewrite.destination))
    else if (pathname === '/') file = join(dist, 'index.html')
  }

  if (!existsSync(file) || statSync(file).isDirectory()) {
    res.writeHead(404).end('404')
    return
  }

  res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(res)
})

server.listen(0, () => {
  const { port } = server.address()

  const child = spawn(browser, [
    '--headless=new',
    '--disable-gpu',
    '--no-sandbox',
    '--run-all-compositor-stages-before-draw',
    // The page fetches its data client-side, so give that time to settle.
    '--virtual-time-budget=15000',
    '--no-pdf-header-footer',
    `--print-to-pdf=${outFile}`,
    `http://localhost:${port}`,
  ])

  child.on('exit', (code) => {
    server.close()
    if (code !== 0 || !existsSync(outFile)) {
      console.error(`PDF export failed (browser exited ${code})`)
      process.exit(1)
    }
    const kb = Math.round(statSync(outFile).size / 1024)
    console.log(`Wrote Oskar-Rabenda-CV.pdf (${kb} KB)`)
  })
})
