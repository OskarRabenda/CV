import EntryMedia from './EntryMedia.jsx'
import Highlights from './Highlights.jsx'
import { formatDuration, formatRange } from '../lib/formatDate.js'

const TYPE_LABELS = {
  work: 'Work',
  education: 'Education',
  project: 'Project',
}

/*
 * Two weights. An entry with a picture is a showcase: picture beside the
 * text. Everything else is a compact row with its dates in the left column.
 */
export default function TimelineEntry({ entry }) {
  const { id, type, title, organisation, location, startDate, endDate, summary, media, link, image } =
    entry
  const duration = formatDuration(startDate, endDate)
  const isFeatured = Boolean(image)

  const when = (
    <>
      <time className="entry__dates" dateTime={startDate}>
        {formatRange(startDate, endDate)}
      </time>
      {duration && <span className="entry__duration">{duration}</span>}
      <span className="entry__kind">{TYPE_LABELS[type] ?? type}</span>
    </>
  )

  return (
    <li
      id={id}
      className={`entry ${isFeatured ? 'entry--featured' : 'entry--compact'}`}
      data-type={type}
    >
      {isFeatured ? (
        <div className="entry__media">
          <EntryMedia image={image} media={media} title={title} />
        </div>
      ) : (
        <p className="entry__aside">{when}</p>
      )}

      <article className="entry__body">
        {isFeatured && <p className="entry__meta">{when}</p>}
        <h3 className="entry__title">{title}</h3>
        <p className="entry__organisation">
          {location ? `${organisation}, ${location}` : organisation}
        </p>

        {summary && <p className="entry__summary">{summary}</p>}

        <Highlights items={entry.highlights ?? []} />

        {link && (
          <p className="entry__actions">
            <a className="entry__link" href={link.url} target="_blank" rel="noreferrer noopener">
              {link.label}
            </a>
          </p>
        )}

        {entry.tags?.length > 0 && (
          <ul className="entry__tags" aria-label="Skills and tools">
            {entry.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        )}
      </article>
    </li>
  )
}
