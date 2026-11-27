import { useState } from 'react'

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false">
      <path d="M4.5 2.8v10.4l8.3-5.2z" fill="currentColor" />
    </svg>
  )
}

/*
 * A project's picture. With footage, the picture is the play button: the
 * <video> is only mounted after a click, so footage costs nothing on load.
 */
export default function EntryMedia({ image, media, title }) {
  const [isPlaying, setIsPlaying] = useState(false)

  const picture = image && (
    <img
      className="shot__frame"
      src={image.src}
      alt={media ? '' : image.alt}
      width={image.width}
      height={image.height}
      loading="lazy"
      decoding="async"
    />
  )

  if (!media) return <figure className="shot">{picture}</figure>

  const label = media.label ?? 'Watch video'

  if (isPlaying) {
    return (
      <figure className="shot">
        <video
          className="shot__frame"
          src={media.src}
          poster={image?.src}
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
        <figcaption className="shot__caption">
          {media.caption ?? `Demonstration of ${title}.`}
        </figcaption>
      </figure>
    )
  }

  return (
    <figure className="shot">
      <button
        type="button"
        className="shot__play"
        onClick={() => setIsPlaying(true)}
        aria-label={image ? `${label}: ${image.alt}` : label}
      >
        {picture}
        <span className="shot__badge" aria-hidden="true">
          <PlayIcon />
          {label}
        </span>
      </button>
      <p className="shot__print-note">Video walkthrough available on the website.</p>
    </figure>
  )
}
