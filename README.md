# CV Timeline

A single-page website that presents my experience as one long, scrollable
timeline. React frontend, Express API, npm workspaces.

## Requirements

Node.js 18 or newer (developed on Node 24).

## Getting started

```bash
npm install
npm run dev
```

`npm run dev` starts both halves at once:

| Process | URL                     | What it does                          |
| ------- | ----------------------- | ------------------------------------- |
| server  | `http://localhost:4000` | Express API                           |
| client  | `http://localhost:5173` | Vite dev server with hot reload       |

Open **http://localhost:5173**. Vite proxies `/api` to the Express server, so
there is nothing to configure.

## Adding your own experience

Everything the page shows lives in one file:

```
server/src/data/timeline.json
```

Edit it and refresh the browser — the server re-reads the file on every
request, so there is no restart and no code change involved.

The file has a `profile` object and an `entries` array. Each entry looks like
this:

```json
{
  "id": "unique-slug",
  "type": "work",
  "title": "Your Role",
  "organisation": "Company Name",
  "location": "Eindhoven, Netherlands",
  "startDate": "2024-04-22",
  "endDate": "2024-10-15",
  "summary": "One or two sentences.",
  "highlights": ["Bullet points about what you did."],
  "tags": ["React", "Node.js"]
}
```

| Field          | Required | Notes                                              |
| -------------- | -------- | -------------------------------------------------- |
| `id`           | yes      | Must be unique across all entries                  |
| `type`         | yes      | `work`, `education`, or `project` — shown on the card |
| `title`        | yes      | Role or qualification                              |
| `organisation` | yes      | Employer, school, or project owner                 |
| `startDate`    | yes      | `YYYY-MM` or `YYYY-MM-DD`                          |
| `endDate`      | no       | Same formats, or `null` for ongoing ("Present")    |
| `location`     | no       |                                                    |
| `summary`      | no       |                                                    |
| `highlights`   | no       | Array of strings                                   |
| `tags`         | no       | Array of strings                                   |
| `shortTitle`   | no       | Label in the experience map                        |
| `image`        | no       | `{ "src": "/media/images/...", "alt": "...", "width", "height" }` |
| `link`         | no       | `{ "url": "https://...", "label": "Visit ..." }`    |
| `media`        | no       | A video; see below                                 |

Dates take either precision. `2024-09` renders as "Sep 2024"; `2024-09-28`
renders as "28 Sep 2024". Mix them freely — durations are calculated correctly
either way.

Entries are sorted newest-first by **start** date, so order in the file does not
matter. If a required field is missing, a `type` is misspelled, a date is
malformed, an `id` repeats, or an entry ends before it starts, the server
refuses to start and prints exactly which entry is wrong.

## Attaching a video to a card

Drop the file into `client/public/media/`, then add a `media` block to that
entry:

```json
{
  "id": "elephant-goes-fishing",
  "title": "Elephant goes Fishing, a Java game",
  "media": {
    "src": "/media/elephant-goes-fishing.mp4",
    "label": "Watch the game",
    "caption": "Casting, reeling, and landing a fish."
  }
}
```

| Field     | Required | Notes                                                      |
| --------- | -------- | ---------------------------------------------------------- |
| `src`     | yes      | Path from the site root. Must start with `/`               |
| `label`   | no       | Button text. Defaults to "Watch video"                     |
| `caption` | no       | Shown under the player                                     |
| `poster`  | no       | Still image, only seen if the reader pauses before playback |

The card shows a small play button. Nothing downloads until it is clicked — the
`<video>` element is not in the page at all until then, and closing it again
removes the element, which stops playback and frees the memory. Cards without a
`media` block show no button.

Anything in `client/public/` is copied verbatim into the build and served at the
same path, so no configuration is needed. Keep clips short and compressed:
git stores every version of a binary forever, so a handful of large re-encodes
will bloat the repository permanently.

## Production

```bash
npm run build
npm start
```

`build` compiles the client to `client/dist`. `start` runs the Express server,
which serves both the API and that build on **http://localhost:4000** — one
process, one port. Set `PORT` to change it.

## Exporting a PDF

```bash
npm run pdf
```

Builds the site and renders it to `Oskar-Rabenda-CV.pdf` in the project root,
using whichever Chrome or Edge is already installed. The file is git-ignored, so
regenerate it whenever the timeline changes rather than keeping a stale copy.

The layout comes from [`client/src/styles/print.css`](client/src/styles/print.css),
which is also what the browser's own Print to PDF uses — so Ctrl+P on the live
site gives the same result. It forces the light palette, drops the video
buttons, and keeps each card whole rather than splitting one across two sheets.

Its first rule is the one that matters: entries are hidden until scrolled into
view, so without overriding that a printed copy comes out almost blank.

Because a PDF cannot carry the videos, the print layout adds two pointers that
are invisible on screen: a line under your name saying how many projects have
footage and linking to the live site, and a note on each card that has a video.
Both come from `profile.website` in `timeline.json`, and the count is derived
from the data, so neither goes stale. Set `profile.website` to a full
`https://` address or the build fails — a dead link on a printed CV is not
something to discover after sending it.

## Deploying to Vercel

The repository is ready to import as-is. In Vercel, **Add New Project**, pick this
repo, and deploy — [`vercel.json`](vercel.json) already supplies the build
command, the output directory, the rewrites, and the cache headers. No
environment variables and no framework preset are needed.

Pushing to the default branch redeploys. To update your experience, edit
`server/src/data/timeline.json`, commit, and push.

### Why there is no server running in production

The timeline never changes at runtime — it is one JSON file on disk. So
`npm run build` runs the client build and then
[`scripts/export-timeline.mjs`](scripts/export-timeline.mjs), which calls the
same `loadTimeline()` the API uses and writes its exact output to
`client/dist/timeline.json`. `vercel.json` then rewrites `/api/timeline` to that
file, so a CDN answers the request instead of a server.

The client is unchanged — it still fetches `/api/timeline` in both environments.
Locally that hits Express through the Vite proxy; in production it hits a static
file. Because the export is generated from `timelineStore`, validation, sort
order, and normalisation are identical in both, and a malformed
`timeline.json` fails the build rather than reaching the site.

The Express server remains the source of truth and still runs locally. It also
still works for self-hosting — see Production above — if you ever want a real
server, for example to add an endpoint that writes.

## API

| Method | Path            | Response                                            |
| ------ | --------------- | --------------------------------------------------- |
| GET    | `/api/timeline` | `{ profile, entries }`, entries sorted newest-first  |
| GET    | `/api/health`   | `{ status: "ok" }`                                   |

## Project structure

```
cv/
├── client/                 React + Vite
│   └── src/
│       ├── components/     Hero, Timeline, TimelineEntry, EntryVideo, Footer
│       ├── hooks/          useTimeline (fetch)
│       ├── lib/            date formatting
│       └── styles/         global tokens + per-section CSS
├── server/                 Node + Express
│   └── src/
│       ├── data/           timeline.json  <- your content
│       ├── lib/            loading, validation, sorting
│       └── routes/
├── scripts/                static export + PDF export
├── vercel.json             deployment config
└── docs/superpowers/specs/ design document
```

## Notes

- Light and dark themes follow the operating system setting. Every text colour
  clears WCAG AA contrast in both.
- The opening band holds the experience map: every entry as a bar on one
  time axis, grouped by kind, with a Today line. Each bar links to its entry.
  Colour means kind everywhere: teal projects, amber work, periwinkle education.
- An entry with an `image` is shown as a showcase, picture beside text; with
  `media` as well, the picture is the play button. Other entries are compact
  rows. Highlights past the third fold behind "Show N more" (print shows all).
- `shortTitle` is the label in the map; it falls back to `title`.
- Schibsted Grotesk is self-hosted from `@fontsource` in static weights. A
  variable font prints to PDF as Type 3 drawings, which ATS parsers cannot
  read, so do not swap it for the variable package.
- No tracking, no external fonts, no CDN requests.
