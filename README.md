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
  "startDate": "2025-09",
  "endDate": null,
  "summary": "One or two sentences.",
  "highlights": ["Bullet points about what you did."],
  "tags": ["React", "Node.js"]
}
```

| Field          | Required | Notes                                              |
| -------------- | -------- | -------------------------------------------------- |
| `id`           | yes      | Must be unique across all entries                  |
| `type`         | yes      | `work`, `education`, or `project` — sets dot colour |
| `title`        | yes      | Role or qualification                              |
| `organisation` | yes      | Employer, school, or project owner                 |
| `startDate`    | yes      | `YYYY-MM`                                          |
| `endDate`      | no       | `YYYY-MM`, or `null` for ongoing ("Present")       |
| `location`     | no       |                                                    |
| `summary`      | no       |                                                    |
| `highlights`   | no       | Array of strings                                   |
| `tags`         | no       | Array of strings                                   |

Entries are sorted newest-first by the server, so order in the file does not
matter. If a required field is missing or a `type` is misspelled, the server
refuses to start and prints exactly which entry is wrong.

## Production

```bash
npm run build
npm start
```

`build` compiles the client to `client/dist`. `start` runs the Express server,
which serves both the API and that build on **http://localhost:4000** — one
process, one port. Set `PORT` to change it.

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
│       ├── components/     Hero, Timeline, TimelineEntry, filters, footer
│       ├── hooks/          useTimeline (fetch), useReveal (scroll animation)
│       ├── lib/            date formatting
│       └── styles/         global tokens + per-section CSS
├── server/                 Node + Express
│   └── src/
│       ├── data/           timeline.json  <- your content
│       ├── lib/            loading, validation, sorting
│       └── routes/
└── docs/superpowers/specs/ design document
```

## Notes

- Light and dark themes follow the operating system setting.
- Scroll-reveal animations are disabled for anyone with
  `prefers-reduced-motion: reduce`, and cards stay visible if the animation
  never runs.
- No tracking, no external fonts, no CDN requests.
