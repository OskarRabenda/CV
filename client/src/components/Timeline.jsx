import TimelineEntry from './TimelineEntry.jsx'

export default function Timeline({ entries }) {
  if (entries.length === 0) {
    return (
      <p className="timeline__empty">Nothing here yet — try a different filter.</p>
    )
  }

  return (
    <ol className="timeline__list">
      {entries.map((entry) => (
        <TimelineEntry key={entry.id} entry={entry} />
      ))}
    </ol>
  )
}
