import ThemeToggle from './ThemeToggle.jsx'

export default function Hero({ profile, videoCount = 0 }) {
  const { name, headline, intro, website } = profile
  const bare = (website ?? '').replace('https://', '').replace('http://', '')
  const displayUrl = bare.endsWith('/') ? bare.slice(0, -1) : bare

  return (
    <header className="hero page">
      <ThemeToggle />
      <div className="page__text">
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
    </header>
  )
}
