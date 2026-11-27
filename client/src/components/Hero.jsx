import { useState } from 'react'
import EntryPreview from './EntryPreview.jsx'
import ExperienceMap from './ExperienceMap.jsx'
import ThemeToggle from './ThemeToggle.jsx'

export default function Hero({ profile, entries }) {
  const [focusId, setFocusId] = useState(null)
  const { name, headline, intro, website } = profile
  const videoCount = entries.filter((entry) => entry.media).length
  const bare = (website ?? '').replace('https://', '').replace('http://', '')
  const displayUrl = bare.endsWith('/') ? bare.slice(0, -1) : bare
  const focused = entries.find((entry) => entry.id === focusId)

  return (
    <header className="band hero">
      <div className="band__inner hero__inner">
        <ThemeToggle />

        <div className="hero__top">
          <div className="hero__identity">
            <h1 className="hero__name">{name}</h1>
            <p className="hero__headline">{headline}</p>
            {intro && <p className="hero__intro">{intro}</p>}
            {/* Print only. On screen the reader is already here, so it would be noise. */}
            {website && (
              <p className="hero__print-note">
                {videoCount > 0
                  ? `${videoCount} of the projects below include a video walkthrough, which a printed copy cannot show. Watch them at `
                  : 'View this timeline online at '}
                <a href={website}>{displayUrl}</a>
              </p>
            )}
          </div>

          <EntryPreview entry={focused ?? entries[0]} isLatest={!focused} />
        </div>

        {/* The map on a tilted tablet; it straightens to face you when you use it. */}
        <div className="tablet">
          <div className="tablet__body">
            <span className="tablet__camera" aria-hidden="true" />
            <div className="tablet__screen">
              <ExperienceMap entries={entries} focusId={focusId} onFocusChange={setFocusId} />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
