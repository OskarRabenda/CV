# Evidence

## Structural

| Fact | Value | Source |
| --- | --- | --- |
| Interactive elements on page | 6 (4 filter chips, 1 scroll cue, 1 email link) | measured DOM |
| Total DOM elements | 188 | measured DOM |
| Landmarks | 4 (`header`, `main`, `footer`, `role="group"`) | measured DOM |
| Repeated affordance | Profile links rendered in two places, same purpose | `client/src/components/Hero.jsx:14-27`, `client/src/components/Footer.jsx:17-27` |
| Idle animations | 1, infinite | `client/src/styles/hero.css:82-96` (`nudge`) |

## Visual

**Type scale actually rendered — 14 distinct sizes (px):**
`11.2, 12, 12.4, 12.8, 13.6, 14, 15.2, 16, 17.6, 20.8, 25.6, 36, 40, 88`
Six of those sit inside a 2.8px band (11.2–14), which is below the threshold of
visible difference. Declared across `client/src/styles/*.css` as 17 separate
`font-size` rules.

**Spacing actually rendered — 21 distinct values (px):**
`2.4, 4, 4.8, 6.4, 7.2, 8, 9.6, 10.4, 12, 14.4, 16, 17.6, 20, 24, 28, 32, 40, 56, 64, 96, 112`
Eight are off any 4px grid (2.4, 4.8, 6.4, 7.2, 9.6, 10.4, 14.4, 17.6).

**Border radii:** 4 distinct — `6px`, `14px`, `999px`, `50%`.

**Distinct text colours rendered:** 7.

**Contrast — WCAG AA failures (normal text needs 4.5:1):**

| Element | Size | Colour | On | Ratio | Theme | Source |
| --- | --- | --- | --- | --- | --- | --- |
| `.hero__cue` | 13.6px | `#8a8a99` | `#f7f7f9` | **3.18** | light | `hero.css:74-86` |
| `.entry__type` (project) | 11.2px | `#d97706` | `#ffffff` | **3.19** | light | `global.css:20` |
| `.entry__duration` | 12.8px | `#8a8a99` | `#ffffff` | **3.40** | light | `timeline.css:180-182` |
| `.footer__note` | 13.6px | `#8a8a99` | `#ffffff` | **3.40** | light | `footer.css:62-66` |
| `.entry__type` (education) | 11.2px | `#0d9488` | `#ffffff` | **3.74** | light | `global.css:19` |
| `.entry__duration` | 12.8px | `#6f6f80` | `#14141b` | **3.72** | dark | `global.css:38` |
| `.footer__note` | 13.6px | `#6f6f80` | `#14141b` | **3.72** | dark | `global.css:38` |
| `.hero__cue` | 13.6px | `#6f6f80` | `#0d0d12` | **3.93** | dark | `global.css:38` |

Root cause is two tokens: `--text-subtle` fails in **both** themes, and two of the
three `--type-*` accents fail in light. 13 of 17 sampled text elements pass.

**States checklist:** empty ✔ (`timeline.css:33-36`), loading ✔ (`App.jsx:26-33`),
error ✔ (`App.jsx:35-46`), success ✔, focus ✔ (`global.css:99-103`,
`:focus-visible` with offset), disabled ✔ (`timeline.css:73-76`). All six present.

## Copy & honesty

Every user-facing string is either CV content from `timeline.json` or one of nine
UI strings. No marketing superlatives, no dark patterns, no fake scarcity, no
confirmshaming, no hidden cost. Labels match behaviour: the filter chips filter,
the email link mails, the scroll cue scrolls.

One inflation: durations round up. `formatDate.js:47-56` counts a month as soon as
the start day comes round again, so a course running 1–25 Oct 2024 (25 days)
displays "1 mo", and 22 Apr – 15 Oct (5.8 months) displays "6 mos". This is the
conventional CV rounding, but it does overstate.

## Weight & friction

| Fact | Value |
| --- | --- |
| Initial JS | 147,999 bytes (48.3 KB gzip) |
| Initial CSS | 8,053 bytes (2.4 KB gzip) |
| Network requests, primary view | 4 |
| `domInteractive` | 21 ms |
| Idle animations | 1 (infinite) |
| Notifications / badges / modals on load | 0 |
| `prefers-reduced-motion` honoured | yes, 4 blocks |
| Dark mode honoured | yes |

## Known gaps

The browser pane would not composite frames, so nothing was verified by eye —
every visual finding here is a computed-style or measured value, not a look.
Time-to-interactive is `domInteractive` from the Navigation Timing API on
localhost, so it excludes real network latency.
