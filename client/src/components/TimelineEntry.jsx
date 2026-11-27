import EntryVideo from './EntryVideo.jsx'
import { formatDuration, formatRange } from '../lib/formatDate.js'

const TYPE_LABELS = {
  work: 'Work',
  education: 'Education',
  project: 'Project',
}

export default function TimelineEntry({ entry }) {
  const { type, title, organisation, location, startDate, endDate, summary, media, link } = entry
  const highlights = entry.highlights ?? []
  const tags = entry.tags ?? []
  const duration = formatDuration(startDate, endDate)
  const isOngoing = !endDate

  return (
    <li className="entry" data-type={type} data-ongoing={isOngoing}>
      <span className="entry__dot" aria-hidden="true" />

      <article>
        <p className="entry__meta">
          <time className="entry__dates" dateTime={startDate}>
            {formatRange(startDate, endDate)}
          </time>
          {duration && <span>{duration}</span>}
          <span>{TYPE_LABELS[type] ?? type}</span>
        </p>

        <h3 className="entry__title">{title}</h3>
        <p className="entry__organisation">
          {location ? `${organisation}, ${location}` : organisation}
        </p>

        {summary && <p className="entry__summary">{summary}</p>}

        {highlights.length > 0 && (
          <ul className="entry__highlights">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        )}

        {(media || link) && (
          <div className="entry__actions">
            {link && (
              <a className="entry__link" href={link.url} target="_blank" rel="noreferrer noopener">
                {link.label}
              </a>
            )}
            {media && <EntryVideo media={media} title={title} />}
          </div>
        )}

        {tags.length > 0 && (
          <ul className="entry__tags" aria-label="Skills and tools">
            {tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </article>
    </li>
  )
}
