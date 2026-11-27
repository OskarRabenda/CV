import { useMemo, useRef, useState } from 'react'
import { formatRange } from '../lib/formatDate.js'

const KINDS = [
  { type: 'project', label: 'Projects' },
  { type: 'work', label: 'Work' },
  { type: 'education', label: 'Education' },
]

// Bars start growing once the tablet has settled into place (see tablet.css).
const MAP_DELAY = 0.9

const MONTH = new Intl.DateTimeFormat('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' })

function startOf(date) {
  const [year, month, day] = date.split('-').map(Number)
  return Date.UTC(year, month - 1, day ?? 1)
}

// A month-only end date means "through the end of that month".
function endOf(date, now) {
  if (!date) return now
  const [year, month, day] = date.split('-').map(Number)
  return day ? Date.UTC(year, month - 1, day) : Date.UTC(year, month, 1)
}

/*
 * Every entry as a bar on one time axis, grouped by kind.
 *
 * On load the bars grow in the order they started (the page's one opening
 * sequence). Moving a mouse across the map scrubs a time cursor: whatever was
 * running at that moment lights up, the rest dims. The row under the pointer,
 * or under keyboard focus, is reported up so the hero can preview it.
 */
export default function ExperienceMap({ entries, focusId, onFocusChange }) {
  const gridRef = useRef(null)
  const [cursor, setCursor] = useState(null)

  const scale = useMemo(() => {
    const now = Date.now()
    const firstYear = Math.min(...entries.map((entry) => Number(entry.startDate.slice(0, 4))))
    const lastYear = new Date(now).getUTCFullYear()
    const from = Date.UTC(firstYear, 0, 1)
    const to = Date.UTC(lastYear + 1, 0, 1)
    const years = []
    for (let year = firstYear; year <= lastYear; year += 1) years.push(year)

    const spans = new Map(
      entries.map((entry) => [entry.id, { start: startOf(entry.startDate), end: endOf(entry.endDate, now) }])
    )
    const order = [...entries].sort((a, b) => spans.get(a.id).start - spans.get(b.id).start)
    const rank = new Map(order.map((entry, index) => [entry.id, index]))

    return { now, from, to, years, spans, rank }
  }, [entries])

  if (entries.length === 0) return null

  const { now, from, to, years, spans, rank } = scale
  const at = (time) => `${(((time - from) / (to - from)) * 100).toFixed(3)}%`
  const isLit = (id) => {
    if (cursor == null) return false
    const { start, end } = spans.get(id)
    return cursor >= start && cursor <= end
  }

  function handlePointerMove(event) {
    if (event.pointerType === 'touch') return
    const grid = gridRef.current.getBoundingClientRect()
    const x = event.clientX - grid.left
    setCursor(x >= 0 && x <= grid.width ? from + (x / grid.width) * (to - from) : null)
    // Keep the last row between groups, so the preview does not flicker.
    const row = event.target.closest('[data-entry]')
    if (row) onFocusChange(row.dataset.entry)
  }

  function handlePointerLeave() {
    setCursor(null)
    onFocusChange(null)
  }

  const todayDelay = MAP_DELAY + entries.length * 0.06

  return (
    <div
      className="map"
      data-cursor={cursor != null}
      data-focus={focusId != null}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="map__axis" aria-hidden="true">
        {years.map((year) => (
          <span key={year} className="map__year" style={{ left: at(Date.UTC(year, 0, 1)) }}>
            {year}
          </span>
        ))}
        {cursor != null && (
          <span className="map__cursor-label" style={{ left: at(cursor) }}>
            {MONTH.format(cursor)}
          </span>
        )}
      </div>

      <div className="map__grid" ref={gridRef} aria-hidden="true">
        {years.map((year) => (
          <span key={year} className="map__gridline" style={{ left: at(Date.UTC(year, 0, 1)) }} />
        ))}
        <span className="map__today" style={{ left: at(now), '--delay': `${todayDelay}s` }}>
          <span className="map__today-label">Today</span>
        </span>
        {cursor != null && <span className="map__cursor" style={{ left: at(cursor) }} />}
      </div>

      {KINDS.map(({ type, label }) => {
        const rows = entries.filter((entry) => entry.type === type)
        if (rows.length === 0) return null
        return (
          <section key={type} className="map__group" data-type={type} aria-label={label}>
            <h2 className="map__group-label">{label}</h2>
            <ul className="map__rows">
              {rows.map((entry) => {
                const { start, end } = spans.get(entry.id)
                return (
                  <li
                    key={entry.id}
                    className="map__row"
                    data-entry={entry.id}
                    data-lit={isLit(entry.id)}
                    data-focused={focusId === entry.id}
                  >
                    <a
                      className="map__link"
                      href={`#${entry.id}`}
                      onFocus={() => onFocusChange(entry.id)}
                      onBlur={() => onFocusChange(null)}
                    >
                      <span className="map__label">{entry.shortTitle ?? entry.title}</span>
                      <span className="map__track">
                        <span
                          className="map__bar"
                          data-ongoing={!entry.endDate}
                          style={{
                            left: at(start),
                            width: `calc(${at(end)} - ${at(start)})`,
                            '--delay': `${MAP_DELAY + rank.get(entry.id) * 0.06}s`,
                          }}
                        />
                      </span>
                      <span className="sr-only">, {formatRange(entry.startDate, entry.endDate)}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
