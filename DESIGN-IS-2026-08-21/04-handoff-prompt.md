# Handoff

````
/make-plan Redesign the CV timeline single-page site (client/src). Current design failed audit at 18/30 with the weakest scores on principles #1 innovative (1/3), #3 aesthetic (1/3), and #10 as little design as possible (1/3).

Verdict paragraph (quoted from 03-verdict.md):
> The page is honest, understandable, and technically careful, but it has no governing visual system — 14 type sizes, 21 spacing values, and four radii accumulated rather than were chosen — and five elements earn no place, so the failures are systemic rather than local.

Why redesign and not refine: the total is 18/30, below the 20 threshold, and the three lowest-scoring principles all trace to one cause — visual decisions were made per-component instead of once at the system level, so patching individual values would leave the cause in place.

Preserve from current design:
- Semantic structure: the ordered list, one `<li>` per entry, `<time dateTime>` on every date range. Scored 3/3 on understandability. `client/src/components/Timeline.jsx:11-17`, `client/src/components/TimelineEntry.jsx:18-31`
- All six interaction states: empty, loading, error, success, focus-visible, disabled. `client/src/App.jsx:26-46`, `client/src/styles/global.css:99-103`, `client/src/styles/timeline.css:73-76`
- The fail-safe reveal contract: content renders visible, JS hides only after an observer is confirmed, hidden state carries `transition: none`. `client/src/hooks/useReveal.js`
- Filter chips with visible counts and `aria-pressed`. `client/src/components/TimelineFilters.jsx`
- Content contract: everything renders from `server/src/data/timeline.json`; no copy lives in components.

Discard:
- Ad-hoc per-component sizing. Evidence: 17 `font-size` rules across `client/src/styles/*.css` producing 14 rendered sizes. Caused failure on principle #3.
- Off-grid spacing. Evidence: 21 rendered spacing values, eight off any 4px grid. Caused failure on principle #3.
- Decorative chrome: scroll-progress bar, infinite bouncing scroll cue, hover lift transform, hero radial accent wash. Evidence: `client/src/components/ScrollProgress.jsx`, `client/src/styles/hero.css:6-9,82-96`, `client/src/styles/timeline.css:141-145`. Caused failures on principles #5, #7, #9, #10.
- Duplicated profile-link affordance in hero and footer. Evidence: `client/src/components/Hero.jsx:14-27` vs `client/src/components/Footer.jsx:17-27`. Caused failure on principle #10.
- Three-hue type encoding on timeline dots, redundant with the type badge that already names the type in words. Evidence: `client/src/styles/global.css:18-20`. Caused failures on principles #8 and #10.

Top moves from the audit (verbatim):
1. #3 aesthetic: Replace 14 ad-hoc type sizes with a 7-step scale and 21 spacing values with a 4px grid, defined once as tokens. Evidence: 01-evidence.md, Visual.
2. #10 as little design as possible: Delete the scroll-progress bar, the bouncing scroll cue, and the duplicated hero link block. Reduce the coloured dot to a single neutral marker, since the type badge already names the type in words. Evidence: ScrollProgress.jsx, Hero.jsx:14-36, Footer.jsx:17-27.
3. #8 thorough: Fix all eight AA contrast failures at the token level: `--text-subtle` in both themes, and the `--type-*` accents in light. Evidence: 01-evidence.md, contrast table.
4. #7 long-lasting: Remove the radial accent wash from the hero. Evidence: hero.css:6-9.
5. #5 unobtrusive: Drop the hover lift transform and the infinite arrow animation so nothing moves that the reader did not move. Evidence: timeline.css:141-145, hero.css:82-96.

Redesign principles in priority order:
1. #10 as little design as possible — every remaining element is load-bearing; removing any one costs the reader information.
2. #3 aesthetic — one type scale, one spacing grid, two radii, one accent hue, visible as a system on inspection.
3. #8 thorough — every text token passes WCAG AA in both themes, verified by measurement rather than by eye.

Deliverables for the plan:
- New information architecture (not derived from old)
- New primary flow (low-fi, labeled, compared side-by-side to current)
- States checklist (empty, loading, error, success, focus, disabled)
- Migration path for users currently on the old design
- Cutover criteria (when is the old design retired)

Anti-patterns to guard against (specific to REDESIGN):
- Porting old structure under new styling
- Keeping both designs behind a flag indefinitely
- Redesigning to follow a trend rather than the principles above
- Treating the Preserve list as optional — it must be filled before this handoff is valid
````
