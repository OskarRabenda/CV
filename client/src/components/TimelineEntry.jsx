import EntryVideo from './EntryVideo.jsx'
import { formatDuration, formatRange } from '../lib/formatDate.js'
import { useReveal } from '../hooks/useReveal.js'

const TYPE_LABELS = {
  work: 'Work',
  education: 'Education',
  project: 'Project',
}

export default function TimelineEntry({ entry }) {
  const [ref, isHidden] = useReveal()
  const { type, title, organisation, location, startDate, endDate, summary } = entry
  const highlights = entry.highlights ?? []
  const tags = entry.tags ?? []
  const duration = formatDuration(startDate, endDate)

  return (
    <li ref={ref} className={`entry ${isHidden ? 'is-hidden' : ''}`} data-type={type}>
      <span className="entry__dot" aria-hidden="true" />

      <article className="entry__card">
        <div className="entry__meta">
          <time className="entry__dates" dateTime={startDate}>
            {formatRange(startDate, endDate)}
          </time>
          {duration && <span className="entry__duration">{duration}</span>}
          <span className="entry__type">{TYPE_LABELS[type] ?? type}</span>
        </div>

        <h2 className="entry__title">{title}</h2>
        <p className="entry__organisation">
          {organisation}
          {location && (
            <>
              {/* A real separator in the DOM, so assistive tech does not read
                  "Company NameEindhoven" as a single word. */}
              <span className="entry__separator" aria-hidden="true">
                {' · '}
              </span>
              <span className="entry__location">{location}</span>
            </>
          )}
        </p>

        {summary && <p className="entry__summary">{summary}</p>}

        {highlights.length > 0 && (
          <ul className="entry__highlights">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {entry.media && <EntryVideo media={entry.media} title={title} />}

        {tags.length > 0 && (
          <ul className="entry__tags" aria-label="Skills and tools">
            {tags.map((tag) => (
              <li key={tag} className="entry__tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>
    </li>
  )
}
