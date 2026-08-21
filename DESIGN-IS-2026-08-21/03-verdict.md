# Verdict

## REDESIGN

> The page is honest, understandable, and technically careful, but it has no
> governing visual system — 14 type sizes, 21 spacing values, and four radii
> accumulated rather than were chosen — and five elements earn no place, so the
> failures are systemic rather than local.

**Why redesign and not refine:** the total is 18/30, below the 20 threshold. No
principle scored 0, so nothing is broken; but the three lowest scores (#3
aesthetic, #10 as little design as possible, #1 innovative) are all consequences
of the same absence — decisions were made per-component instead of once, at the
system level. Patching individual values would leave the cause in place.

**What is not wrong:** understandability (3/3) is genuinely good and must survive
the redesign untouched. Honesty, thoroughness, and usefulness are all mid-band for
specific, fixable reasons rather than structural ones.

## Highest-leverage moves

1. **#3 aesthetic** — Replace 14 ad-hoc type sizes with a 7-step scale and 21
   spacing values with a 4px grid, defined once as tokens.
   Evidence: `01-evidence.md`, Visual.
2. **#10 as little design as possible** — Delete the scroll-progress bar, the
   bouncing scroll cue, and the duplicated hero link block. Reduce the coloured
   dot to a single neutral marker, since the type badge already names the type in
   words. Evidence: `ScrollProgress.jsx`, `Hero.jsx:14-36`, `Footer.jsx:17-27`.
3. **#8 thorough** — Fix all eight AA contrast failures at the token level:
   `--text-subtle` in both themes, and the `--type-*` accents in light.
   Evidence: `01-evidence.md`, contrast table.
4. **#7 long-lasting** — Remove the radial accent wash from the hero.
   Evidence: `hero.css:6-9`.
5. **#5 unobtrusive** — Drop the hover lift transform and the infinite arrow
   animation so nothing moves that the reader did not move.
   Evidence: `timeline.css:141-145`, `hero.css:82-96`.
