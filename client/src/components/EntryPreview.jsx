import { formatDuration, formatRange } from '../lib/formatDate.js'

const KIND_LABELS = { project: 'Project', work: 'Work', education: 'Education' }

function firstSentence(text) {
  const stop = text.indexOf('. ')
  const sentence = stop > 0 ? text.slice(0, stop + 1) : text
  return sentence.length > 170 ? `${sentence.slice(0, 167).trimEnd()}…` : sentence
}

/*
 * The hero's preview of whichever entry the map points at. It repeats what
 * the entry below already says, so it is hidden from assistive tech; the
 * map's own links carry the names and dates for them.
 */
export default function EntryPreview({ entry, isLatest }) {
  if (!entry) return null
  const { type, title, startDate, endDate, summary, image } = entry
  const duration = formatDuration(startDate, endDate)
  const fromYear = startDate.slice(0, 4)
  const toYear = endDate ? endDate.slice(0, 4) : 'now'

  return (
    <aside className="preview" data-type={type} aria-hidden="true">
      <div className="preview__card" key={entry.id}>
        <div className="preview__visual">
          {image ? (
            <img className="preview__image" src={image.src} alt="" decoding="async" />
          ) : (
            <span className="preview__span">
              {fromYear === toYear ? fromYear : `${fromYear}–${toYear}`}
            </span>
          )}
        </div>
        <div className="preview__text">
          <p className="preview__kind">
            {isLatest ? `Latest ${KIND_LABELS[type]?.toLowerCase() ?? type}` : KIND_LABELS[type] ?? type}
          </p>
          <p className="preview__title">{title}</p>
          <p className="preview__when">
            {formatRange(startDate, endDate)}
            {duration && <span className="preview__duration">{duration}</span>}
          </p>
          {summary && <p className="preview__summary">{firstSentence(summary)}</p>}
        </div>
      </div>
    </aside>
  )
}
