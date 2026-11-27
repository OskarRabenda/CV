import { formatRange } from '../lib/formatDate.js'

const KINDS = [
  { type: 'project', label: 'Projects' },
  { type: 'work', label: 'Work' },
  { type: 'education', label: 'Education' },
]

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
 * Every entry as a bar on one time axis, grouped by kind. Shows at a glance
 * what ran in parallel and what is still going on. Each bar links to its
 * entry further down the page.
 */
export default function ExperienceMap({ entries }) {
  if (entries.length === 0) return null

  const now = Date.now()
  const firstYear = Math.min(...entries.map((entry) => Number(entry.startDate.slice(0, 4))))
  const lastYear = new Date(now).getUTCFullYear()
  const from = Date.UTC(firstYear, 0, 1)
  const to = Date.UTC(lastYear + 1, 0, 1)
  const at = (time) => `${(((time - from) / (to - from)) * 100).toFixed(3)}%`

  const years = []
  for (let year = firstYear; year <= lastYear; year += 1) years.push(year)

  return (
    <div className="map">
      <div className="map__axis" aria-hidden="true">
        {years.map((year) => (
          <span key={year} className="map__year" style={{ left: at(Date.UTC(year, 0, 1)) }}>
            {year}
          </span>
        ))}
      </div>

      <div className="map__grid" aria-hidden="true">
        {years.map((year) => (
          <span key={year} className="map__gridline" style={{ left: at(Date.UTC(year, 0, 1)) }} />
        ))}
        <span className="map__today" style={{ left: at(now) }}>
          <span className="map__today-label">Today</span>
        </span>
      </div>

      {KINDS.map(({ type, label }) => {
        const rows = entries.filter((entry) => entry.type === type)
        if (rows.length === 0) return null
        return (
          <section key={type} className="map__group" data-type={type} aria-label={label}>
            <h2 className="map__group-label">{label}</h2>
            <ul className="map__rows">
              {rows.map((entry) => {
                const start = startOf(entry.startDate)
                const end = endOf(entry.endDate, now)
                return (
                  <li key={entry.id}>
                    <a className="map__link" href={`#${entry.id}`}>
                      <span className="map__label">{entry.shortTitle ?? entry.title}</span>
                      <span className="map__track">
                        <span
                          className="map__bar"
                          data-ongoing={!entry.endDate}
                          style={{ left: at(start), width: `calc(${at(end)} - ${at(start)})` }}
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
