# Scope

**Audited:** the CV timeline single-page site, served from `http://localhost:4000`
(production build) and sourced from `client/src/`.

**Surfaces:** the single page in both colour schemes — hero, filter bar, timeline
list (7 entries), footer — plus the loading and error screens.

**Primary user:** someone assessing Oskar Rabenda — a recruiter, admissions
reviewer, or collaborator.

**Primary task:** read his experience in chronological order and judge relevance.
Secondary: get in touch.

**Constraints:** React + Express, no CSS framework, no external fonts or CDN,
system-preference theming, content driven entirely by
`server/src/data/timeline.json`.

**Evidence method:** measured directly in the browser against the production
build (computed styles, contrast ratios, resource timing, DOM counts) and read
from source. No subagents were used — the operator's standing instruction is not
to spawn agents unless asked. Two early readings were discarded as stale-cache
artifacts of a non-compositing browser pane and re-measured after a reload.

**Not audited:** the server, the data schema, and content accuracy — all
out of scope for a design audit.
