# After implementation

The redesign in `03-verdict.md` was carried out rather than handed off, at the
operator's request. Re-measured against the same anchors, on the same build.

| # | Principle | Before | After | What changed |
| --- | --- | --- | --- | --- |
| 1 | innovative | 1 | 1 | Unchanged. Still a conventional timeline pattern. |
| 2 | useful | 2 | 3 | Hero dropped from a full viewport (720px) to 282px; the timeline is visible on load. |
| 3 | aesthetic | 1 | 3 | 14 type sizes to 6; 21 spacing values to 8, all on a 4px grid; 4 radii to 3. |
| 4 | understandable | 3 | 3 | Preserved untouched: `<ol>`/`<li>`, 7 `<time datetime>`, 4 landmarks, `aria-pressed` chips. |
| 5 | unobtrusive | 2 | 3 | Removed progress bar, bouncing cue, hover-lift transform. 0 idle animations. |
| 6 | honest | 2 | 2 | Unchanged — duration rounding still rounds up. See below. |
| 7 | long-lasting | 2 | 3 | Hero radial accent wash removed. |
| 8 | thorough | 2 | 3 | All 8 WCAG AA failures fixed at token level; 17/17 samples pass in both themes. |
| 9 | environmentally friendly | 2 | 2 | Idle animation gone, CSS down 19%, but JS is still 147 KB (>100 KB anchor). |
| 10 | as little design as possible | 1 | 2 | 5 removable elements down to ~2 (duration chip, section heading). |

**Total: 18/30 → 25/30.** Above the REFINE threshold with no principle at 0.

## Measured before / after

| Metric | Before | After |
| --- | --- | --- |
| Rendered type sizes | 14 | 6 (12, 14, 16, 20, 28, 64) |
| Rendered spacing values | 21 (8 off-grid) | 8 (0 off-grid) |
| Border radii | 4 | 3 + intrinsic circle |
| Distinct text colours | 7 | 5 |
| WCAG AA text failures | 8 | 0 |
| Idle animations | 1 (infinite) | 0 |
| CSS bytes | 8,053 | 6,530 |
| Hero height before content | 720px | 282px |
| DOM elements | 188 | 183 |

## Deliberately not done

**#6 honest stays at 2.** `formatDate.js` still counts a month as soon as the
start day comes round, so a 25-day course reads "1 mo". Fixing it means either
showing day counts for short entries — unusual on a CV — or dropping durations
for anything under a month. It is a content-display decision, not a styling one,
so it was left for the owner to call.

**#9 stays at 2.** Reaching the <100 KB anchor means dropping React, which is a
stack decision well outside a design pass.

**#1 stays at 1.** Scoring it higher would require inventing a novel pattern; the
audit's own rule is that innovation is never an end in itself.

## Reversible judgement calls

- **Type colour removed from the dots.** All dots are now one neutral marker,
  because the badge already names the type in words and colour-only encoding
  fails accessibility anyway. If scanning by colour matters more than restraint,
  reinstate three `--type-*` tokens — but pick values that clear 4.5:1 on
  `--surface` in light, which the originals (`#0d9488`, `#d97706`) did not.
- **Scroll-progress bar removed.** The browser scrollbar already reports depth.
