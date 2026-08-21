# Scorecard

Scored against the Phase 2 anchors. Ties broken downward; worst instance scored,
not the mean.

**1. Good design is innovative — 1/3**
Evidence: vertical spine + dots + filter chips is the standard CV-timeline
pattern; the additions are craft, not form (`Timeline.jsx`, `TimelineEntry.jsx`).
Justification: it imitates a well-trodden pattern with minor variation (day-level
dates, duration chips) rather than refreshing the pattern itself — anchor 1, not 2.

**2. Good design makes a product useful — 2/3**
Evidence: primary task needs zero interaction, filters are optional, no decoy
actions; but the hero occupies a full viewport before any content (`hero.css:1-8`,
`min-height: 100svh`).
Justification: the task completes, but an adjacent surface — a full screen of
scrolling — is imposed before it begins.

**3. Good design is aesthetic — 1/3**
Evidence: 14 rendered type sizes with six inside a 2.8px band; 21 spacing values,
eight off-grid; 4 radii (`01-evidence.md`, Visual).
Justification: far more than five inconsistencies, and no single visible system
governs type, spacing, or radius — anchor 1.

**4. Good design makes a product understandable — 3/3**
Evidence: semantic `<ol>`/`<li>` with `<time>`, chips carrying both label and
count with `aria-pressed`, 4 landmarks, plain labels throughout.
Justification: a first-time user names every primary control correctly; nothing
needs a tooltip.

**5. Good design is unobtrusive — 2/3**
Evidence: no sticky header, no modals; but a perpetually bouncing arrow
(`hero.css:82-96`), a hover lift on every card (`timeline.css:141-145`), and a
meta row stacking dot colour + duration + type badge.
Justification: chrome is visible but quiet — it does not dominate, yet it does not
fully recede either.

**6. Good design is honest — 2/3**
Evidence: no dark patterns, no superlatives; durations round up
(`formatDate.js:47-56`) so 25 days reads "1 mo".
Justification: one minor inflation, conventional but still an overstatement —
anchor 2.

**7. Good design is long-lasting — 2/3**
Evidence: system font stack, no glassmorphism, no skeuomorphism; one radial
accent wash in the hero (`hero.css:6-9`).
Justification: exactly one firmly-evidenced dated marker. The indigo-on-near-black
palette also reads as of-its-moment, but calling that dated is taste, not
evidence, so it is not counted.

**8. Good design is thorough down to the last detail — 2/3**
Evidence: all six states present and deliberate, reduced-motion honoured in four
places, reveal animation built to fail safe; against that, eight AA contrast
failures on micro-text.
Justification: no state is missing, but the smallest text — the layer where care
shows — is rough.

**9. Good design is environmentally friendly — 2/3**
Evidence: 148 KB initial JS, 4 requests, 21 ms to interactive, dark mode and
reduced-motion honoured, one infinite idle animation.
Justification: motion is gated and weight is modest, but 148 KB exceeds the 100 KB
anchor and an animation runs forever on an idle screen.

**10. Good design is as little design as possible — 1/3**
Evidence: five removable elements — scroll-progress bar (`ScrollProgress.jsx`),
bouncing cue (`Hero.jsx:29-36`), duplicated profile links (`Hero.jsx:14-27` vs
`Footer.jsx:17-27`), coloured dot as a second encoding of the type badge, hover
lift transform.
Justification: 3–5 removable elements without breaking the task — anchor 1.

---

**Total: 18/30**
