# Experience Timeline — Design

**Date:** 2026-08-21
**Status:** Approved

## Goal

A single-page website whose main content is one long, scrollable timeline of my
professional and educational experience. No routing, no multi-page navigation —
the page *is* the timeline.

## Stack

- **Frontend:** React 18 with Vite, plain JavaScript + JSX (no TypeScript).
- **Styling:** Plain CSS with CSS custom properties. No CSS framework.
- **Backend:** Node.js with Express, serving the timeline as JSON and serving
  the production client build.
- **Repo layout:** npm workspaces monorepo (`client`, `server`).

Dependency budget is deliberately small: React, Vite, Express, and
`concurrently` for the dev script.

## Structure

```
cv/
├── package.json           workspaces + dev/build/start scripts
├── README.md
├── .gitignore
├── docs/superpowers/specs/
├── server/
│   ├── src/app.js         express app: middleware, routes, static build
│   ├── src/index.js       listen on PORT (default 4000)
│   ├── src/routes/timeline.js
│   └── src/data/timeline.json    single source of truth for content
└── client/
    ├── vite.config.js     dev proxy /api -> http://localhost:4000
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── hooks/useTimeline.js
        ├── components/
        │   ├── Hero.jsx
        │   ├── ScrollProgress.jsx
        │   ├── Timeline.jsx
        │   ├── TimelineEntry.jsx
        │   ├── TimelineFilters.jsx
        │   └── Footer.jsx
        └── styles/
```

## Data model

`server/src/data/timeline.json` holds a `profile` object and an `entries`
array. Each entry:

| Field          | Type              | Notes                                       |
| -------------- | ----------------- | ------------------------------------------- |
| `id`           | string            | Stable slug, used as React key              |
| `type`         | enum              | `work` \| `education` \| `project`          |
| `title`        | string            | Role or qualification                       |
| `organisation` | string            | Employer, school, or project owner          |
| `location`     | string            | City, country                               |
| `startDate`    | string `YYYY-MM`  |                                             |
| `endDate`      | string \| null    | `null` means ongoing, rendered as "Present" |
| `summary`      | string            | One or two sentences                        |
| `highlights`   | string[]          | Bullet points                               |
| `tags`         | string[]          | Skills or tools                             |

The file ships with placeholder entries in the correct shape. Filling in real
experience means editing this one file — no code changes.

## API

| Method | Path            | Response                                          |
| ------ | --------------- | ------------------------------------------------- |
| GET    | `/api/timeline` | `{ profile, entries }`, entries sorted newest-first |
| GET    | `/api/health`   | `{ status: "ok" }`                                |

Sorting happens server-side so the client renders what it receives. Unknown
`/api/*` paths return a JSON 404. In production the server also serves
`client/dist` and falls back to `index.html` for non-API routes.

## Frontend behaviour

- **Hero** — name, headline, short intro, and a scroll cue.
- **Filters** — chips for all / work / education / projects. Filtering is
  client-side over the fetched array.
- **Timeline** — a semantic ordered list. A vertical spine runs down the left
  with one dot per entry; every card sits to the right of the spine. The layout
  is identical on mobile and desktop, only spacing changes.
- **Entry cards** — date range, title, organisation, location, summary,
  highlights, tags. Entry type is signalled by dot colour and a small label.
- **Scroll animation** — `IntersectionObserver` adds a visible class as each
  card enters the viewport, producing a fade-and-rise. Fully disabled under
  `prefers-reduced-motion: reduce`.
- **Scroll progress** — a thin fixed bar at the top of the viewport tracking
  document scroll depth.

## Data flow

`App` calls `useTimeline()`, which fetches `/api/timeline` once on mount and
returns `{ profile, entries, status, error }`. `status` is one of `loading`,
`success`, `error`. `App` renders a skeleton while loading and a retryable
message on error. Components below `App` receive plain props and hold no
fetching logic.

## Error handling

- Non-2xx responses and network failures resolve to `status: "error"` with a
  human-readable message and a retry button.
- The server guards against a malformed data file at startup and logs a clear
  error rather than serving a broken payload.
- Missing optional fields (`location`, `tags`, `highlights`) render as absent
  rather than throwing.

## Testing

Manual verification for this iteration: `npm run dev` serves the page,
`/api/timeline` returns the expected payload, `npm run build` produces
`client/dist`, and `npm start` serves that build on a single port. Automated
tests are out of scope for the initial build.

## Out of scope

Contact form, CMS or admin UI, dark/light toggle (the page respects the system
preference), analytics, deployment configuration, internationalisation.
