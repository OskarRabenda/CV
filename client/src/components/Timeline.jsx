import TimelineEntry from './TimelineEntry.jsx'

// Entries arrive newest first, so each year's entries are already together.
function groupByStartYear(entries) {
  const years = []
  for (const entry of entries) {
    const year = entry.startDate.slice(0, 4)
    const current = years[years.length - 1]
    if (current && current.year === year) {
      current.entries.push(entry)
    } else {
      years.push({ year, entries: [entry] })
    }
  }
  return years
}

export default function Timeline({ entries }) {
  if (entries.length === 0) {
    return <p className="timeline__empty page__text">No entries yet.</p>
  }

  return groupByStartYear(entries).map(({ year, entries: yearEntries }) => (
    <section key={year} className="year" aria-labelledby={`year-${year}`}>
      <h2 id={`year-${year}`} className="year__label">
        {year}
      </h2>
      <ol className="year__entries">
        {yearEntries.map((entry) => (
          <TimelineEntry key={entry.id} entry={entry} />
        ))}
      </ol>
    </section>
  ))
}
