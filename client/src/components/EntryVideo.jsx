import { useId, useState } from 'react'

/*
 * A disclosure, not an embed. The <video> element is only mounted once the
 * reader asks for it, so a card with footage costs nothing on page load --
 * no poster, no metadata, no bytes.
 */
export default function EntryVideo({ media, title }) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()
  const label = media.label ?? 'Watch video'

  return (
    <div className="media">
      <button
        type="button"
        className="media__toggle"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg
          className="media__icon"
          viewBox="0 0 16 16"
          width="14"
          height="14"
          aria-hidden="true"
          focusable="false"
        >
          {isOpen ? (
            <path d="M4 4h3v8H4zM9 4h3v8H9z" fill="currentColor" />
          ) : (
            <path d="M5 3.2v9.6l7.5-4.8z" fill="currentColor" />
          )}
        </svg>
        {isOpen ? 'Hide video' : label}
      </button>

      <p className="media__print-note">Video walkthrough available on the website.</p>

      <div className="media__panel" id={panelId} hidden={!isOpen}>
        {isOpen && (
          <figure className="media__figure">
            <video
              className="media__player"
              src={media.src}
              poster={media.poster}
              controls
              autoPlay
              playsInline
              preload="none"
            >
              <p>
                This browser cannot play the video.{' '}
                <a href={media.src} download>
                  Download it instead
                </a>
                .
              </p>
            </video>
            <figcaption className="media__caption">
              {media.caption ?? `Demonstration of ${title}.`}
            </figcaption>
          </figure>
        )}
      </div>
    </div>
  )
}
